/* scripts/chrome_guard.mjs: a Chrome a script launches is closed when the script exits, whatever the exit
   (Lesson 12, 2026-12-16, designer: "any check that launches Chrome should close it when it exits, even on failure").
   Until then each script closed Chrome on its normal path only: an error thrown, Ctrl-C, a timeout or a kill left its
   headless Chrome running, adopted by launchd (one ran for two days). Every script that calls spawn(CHROME, …) calls
   guardChrome(child, profile) on the next statement; scripts/concept/build_stand.py stops the build otherwise.

   guardChrome(child, profile):
   - on the process's 'exit' event, which Node fires on process.exit(), on the end of the event loop and on an uncaught
     exception or unhandled rejection: kills Chrome (SIGKILL, so it can't linger) and deletes its throwaway profile;
   - on SIGINT, SIGTERM and SIGHUP (Ctrl-C, a timeout, a closed terminal): exits with 128 + the signal's number, so the
     'exit' handler runs;
   - first, sweeps the leftovers of runs that ended in a way no handler sees (SIGKILL of node, a crash of node itself):
     a headless Chrome whose parent is gone (PPID 1) and whose profile is one of ours, a folder in the system temp
     folder whose name starts with "onrace-" (every script's mkdtempSync prefix). Nothing else is touched.
   - deletes the profile only once no Chrome process still uses it (a wait of at most 3 seconds, polled): deleted
     while Chrome was still exiting, it was written again, which left a profile folder in the temp folder after almost
     every run (about a hundred by 2026-12-16). The sweep also removes our profile folders that no process uses and
     that are older than ten minutes, so a run still starting up elsewhere keeps its own. */
import { execFileSync } from 'node:child_process';
import { rmSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const OURS = join(tmpdir(), 'onrace-');
const STALE_MS = 10 * 60 * 1000;
const processes = () => {
  try { return execFileSync('ps', ['-axo', 'pid=,ppid=,command='], { encoding: 'utf8' }).split('\n').map(l => l.match(/^\s*(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean); }
  catch { return []; }
};
const inUse = profile => processes().some(m => m[3].includes('--user-data-dir=' + profile));
const pause = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);   // a synchronous wait: an exit handler can't await

export function sweepOrphans() {
  let n = 0;
  for (const m of processes()) {   // a headless Chrome of ours whose script is gone
    if (m[2] !== '1' || !m[3].includes('--headless') || !m[3].includes('--user-data-dir=' + OURS)) continue;
    try { process.kill(Number(m[1]), 'SIGKILL'); n++; } catch {}
  }
  if (n) pause(500);
  const live = processes().map(m => m[3]).join('\n');
  for (const name of readdirSync(tmpdir())) {   // our profile folders nothing uses any more
    if (!name.startsWith('onrace-')) continue;
    const dir = join(tmpdir(), name);
    try { if (Date.now() - statSync(dir).mtimeMs < STALE_MS || live.includes('--user-data-dir=' + dir)) continue; rmSync(dir, { recursive: true, force: true }); } catch {}
  }
  return n;
}

export function guardChrome(child, profile) {
  sweepOrphans();
  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    try { child.kill('SIGKILL'); } catch {}
    for (let i = 0; i < 30 && inUse(profile); i++) pause(100);   // Chrome's helpers leave a moment after it
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  };
  process.on('exit', close);
  for (const [sig, n] of [['SIGINT', 2], ['SIGTERM', 15], ['SIGHUP', 1]]) process.on(sig, () => process.exit(128 + n));
  return close;
}

/* guardSocket(ws, script, limits): every command a script sends to Chrome over the DevTools socket gets an answer within
   30 seconds, or the script stops (designer, 2026-12-16: the build stalled 3 h 46 min in check_docs_stages, a command
   Chrome never answered, waited on with no timeout).
   - The limit is per command, from when it is sent. `limits` gives a longer one by method where the script itself
     bounds a longer wait (check_docs_stages: { 'Runtime.evaluate': 75000 }, above its own 60 s bound).
   - A command whose script has since sent another one is no longer waited on (the script moved on, as after its own
     bound): its timer is dropped. Only the newest command still waiting stops the script.
   - On a timeout: "<script>: Chrome didn't answer <method> within <n> s on <page>", the page being the last address
     the script navigated to, then exit 3, which the build reads as "the browser or the network failed" and
     scripts/ship.sh retries once. The 'exit' handler of guardChrome() closes Chrome. */
export function guardSocket(ws, script, limits = {}) {
  const timers = new Map(); let newest = 0, page = 'about:blank';
  const send = ws.send.bind(ws);
  ws.send = data => {
    try {
      const m = JSON.parse(data);
      if (m.method === 'Page.navigate' && m.params?.url) page = m.params.url.replace(/^http:\/\/127\.0\.0\.1:\d+\//, '');
      if (m.id) {
        newest = m.id; const ms = limits[m.method] || 30000;
        timers.set(m.id, setTimeout(() => {
          timers.delete(m.id);
          if (m.id !== newest) return;   // the script has moved on to a newer command
          console.log(`${script}: Chrome didn't answer ${m.method} within ${ms / 1000} s on ${page}: stopped, exit 3`);
          process.exit(3);
        }, ms));
      }
    } catch {}
    return send(data);
  };
  ws.addEventListener('message', e => { try { const m = JSON.parse(e.data); if (m.id && timers.has(m.id)) { clearTimeout(timers.get(m.id)); timers.delete(m.id); } } catch {} });
  ws.addEventListener('close', () => { for (const t of timers.values()) clearTimeout(t); timers.clear(); });
  return ws;
}
