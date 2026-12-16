/* The interactive map's behaviour (Lesson 11, 2026-12-07; DESIGN.md → Width → The map, → Motion → The map;
   the look is interactive-map.css). Loaded with defer by Race browse only.
   - Lazy: MapLibre GL JS (5.24.1, the maintained 5.x line; 6.x ships as ES modules only) is fetched from jsdelivr only
     once the static map's frame is on screen: at once on a desktop, where the map is always there; on a phone or a
     tablet when Map is chosen.
   - The style is built here from the map roles in tokens.css (--map-water, --map-land, --map-lines, --text-secondary),
     read from the page, so it follows the theme; the tiles are OpenFreeMap's (OpenMapTiles schema, no API key). The
     glyphs for the few place labels are OpenFreeMap's Noto Sans: a map draws its labels on the GPU, so the page's own
     fonts can't be used there. The credit OpenFreeMap asks for is behind an "i" button on a phone and a tablet (the way
     MapLibre's compact attribution and Apple Maps keep the map clear; 2026-12-16), in the corner on a desktop.
   - The races are the static pins already on the page (their names, their filter, their link): each becomes a marker
     button with the same name; a tap on it is a tap on its pin, so a phone opens Race detail and a desktop chooses the
     race in its pane (split-view.js), as before. Races too close to tell apart cluster into a count capsule (the number
     only, centred on them; 2026-12-16); a tap zooms in.
   - The camera, MapLibre's one exception to the motion check (scripts/build_components.py): every move goes through
     camera() below, which reads the duration and the curve from the tokens (--dur-slow and --ease-standard for flyTo,
     --dur-base for a zoom step) and, under reduced motion, jumps instead. Nothing sets essential: true, so MapLibre's own
     reduced-motion rule holds too. The map fits the filtered races on load, with no animation; choosing a race flies
     there; nothing moves the camera for show. On a phone and a tablet (2026-12-16) it fits the region with the most of
     them, not all of them: the whole world at a phone's width is two clusters and no name, while one region shows its
     races by name, and the rest are a pinch away (region() below). A desktop's open map fits them all.
   - Fallback: no WebGL, or the library, the style or the first tiles not in within TIMEOUT: the live map is removed and
     the static map with its pins stays, as it was. The build's checks run that way (they block the network); one check
     (scripts/check_live_map.mjs) loads the live map. */
(function () {
  var LIB = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.js';
  var TILES = 'https://tiles.openfreemap.org/planet';
  var GLYPHS = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf';
  var TIMEOUT = 12000;   // ms: the library, the style and the first tiles all drawn; past it, the static map stays
  var REGION_KM = 2000;   // races closer than this, in a chain, are one region (designer confirmed, 2026-12-16): a continent's races, never an ocean apart
  var frame = document.querySelector('.map-placeholder.has-pins');
  if (!frame) return;
  var html = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var started = false, ready = false, map = null, live = null, timer = null, shown = {}, half = 0, touched = false;

  // ---------------------------------------------------------------- tokens
  function token(n, el) { return getComputedStyle(el || html).getPropertyValue(n).trim(); }
  function ms(v) { v = String(v).trim(); return /ms$/.test(v) ? parseFloat(v) : /s$/.test(v) ? parseFloat(v) * 1000 : 0; }
  function length(v, el) {   // a token's length in px, measured (it may be rem or a calc)
    var p = document.createElement('div'); p.style.cssText = 'position:absolute;visibility:hidden;width:' + v;
    (el || frame).appendChild(p); var w = p.getBoundingClientRect().width; p.remove(); return w;
  }
  function bezier(v) {   // a cubic-bezier() curve token as an easing function of t in 0..1
    var m = /cubic-bezier\(([^)]+)\)/.exec(v); if (!m) return function (t) { return t; };
    var c = m[1].split(',').map(parseFloat), x1 = c[0], y1 = c[1], x2 = c[2], y2 = c[3];
    var bx = function (t) { return 3 * x1 * t * (1 - t) * (1 - t) + 3 * x2 * t * t * (1 - t) + t * t * t; };
    var by = function (t) { return 3 * y1 * t * (1 - t) * (1 - t) + 3 * y2 * t * t * (1 - t) + t * t * t; };
    return function (x) { var lo = 0, hi = 1, t = x; for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; } return by(t); };
  }

  // ---------------------------------------------------------------- the camera: MapLibre's one exception to the motion check
  function camera(kind, opts, role, still) {   // still: the page's own framing (on load, on a resize), no animation and not a person's move
    if (!still) touched = true;   // a person moved it (a zoom button, a cluster, a chosen race): a resize no longer refits
    var o = Object.assign({}, opts, { padding: padding() }), b = o.bounds; delete o.bounds;
    if (still) o.animate = false;
    else if (reduce.matches) { o.animate = false; if (kind === 'flyTo' || kind === 'easeTo') kind = 'jumpTo'; }   // reduced motion: jump, never fly
    else { o.duration = ms(token(role || '--dur-slow')); o.easing = bezier(token('--ease-standard')); }
    if (kind === 'fitBounds') map.fitBounds(b, o); else map[kind](o);
  }
  /* What floats over the map, in px in from each of its edges (2026-12-14: on a desktop Berlin hid under the cards' line,
     on a phone pins were cut at both sides). Measured, not assumed, so it holds at every width and text size:
     - left: a desktop's cards (--map-cover, the window's part they take; 0 elsewhere);
     - top: whatever lies over the map's top beyond the cards: the count's glass label (phone, tablet), the Filters
       capsule and its chips (desktop), the zoom capsule;
     - bottom: the floating tab bar (phone, tablet), which the map runs on behind. */
  function covers() {
    var m = live.getBoundingClientRect(), left = length('var(--map-cover, 0px)'), c = { top: 0, right: 0, bottom: 0, left: left };
    function over(sel) {
      return Array.prototype.map.call(document.querySelectorAll(sel), function (e) { return e.getBoundingClientRect(); }).filter(function (r) {
        return r.width && r.height && r.right > m.left + left + 1 && r.left < m.right && r.bottom > m.top && r.top < m.bottom;
      });
    }
    // what floats in the map's top half covers it from the top, the rest from the bottom: on a phone and a tablet the
    // collapsed top bar, the search and the controls' capsules (the map runs under them since 2026-12-15); the Filters
    // capsule and chips; the zoom, the "i" and the credit; the tab bar
    over('.top-bar--large, main > header:not(.top-bar), .controls, .controls .filters-trigger, .controls .chips-bar:not([hidden]), .map-live .map-zoom, .map-live .map-info, .map-live .map-credit, body > .bottom-nav').forEach(function (r) {
      if (r.top + r.height / 2 - m.top < m.height / 2) c.top = Math.max(c.top, r.bottom - m.top); else c.bottom = Math.max(c.bottom, m.bottom - r.top);
    });
    return c;
  }
  /* The padding a fit and a move use: past what floats over the map, a gutter, and the marker's own reach from its
     coordinate (the label stands above the dot, half its width to each side), so every marker and cluster is drawn
     whole in the open part of the map. If the map is too small for all of it, the gutters give way first, then the
     covers shrink in proportion, so MapLibre can always fit. */
  function padding() {
    var gap = length('var(--space-4)'), dot = length('var(--map-pin-dot)'), up = length('var(--target)'), c = covers();
    var p = { top: c.top + gap + up, right: c.right + gap + half, bottom: c.bottom + gap + dot, left: c.left + gap + half };
    var w = live.clientWidth, h = live.clientHeight, room = length('var(--target)');
    var sx = (p.left + p.right) > w - room ? (w - room) / (p.left + p.right) : 1, sy = (p.top + p.bottom) > h - room ? (h - room) / (p.top + p.bottom) : 1;
    return { top: p.top * sy, right: p.right * sx, bottom: p.bottom * sy, left: p.left * sx };
  }
  function measure(list) {   // half the widest marker the map may draw (its label, or a cluster's count), measured in the map's own type
    var probe = document.createElement('div'); probe.className = 'map-marker'; probe.style.position = 'absolute'; probe.style.visibility = 'hidden';
    live.appendChild(probe); var widest = 0;
    list.map(function (r) { return r.label; }).concat([String(list.length)]).forEach(function (t) {
      probe.innerHTML = ''; var sp = document.createElement('span'); sp.textContent = t; probe.appendChild(sp);
      widest = Math.max(widest, probe.getBoundingClientRect().width);
    });
    probe.remove(); return widest / 2;
  }
  function fit() {   // the filtered races, framed in the open part of the map: on load (no animation) and on a resize until a person moves the map
    var list = region(races()); if (!list.length) return;
    camera('fitBounds', { bounds: bounds(list), maxZoom: 6 }, null, true);
  }

  // ---------------------------------------------------------------- the races: the static pins
  function races() {
    return Array.prototype.filter.call(frame.querySelectorAll('.map-pin'), function (p) { return !p.hidden; }).map(function (p) {
      var ll = (p.getAttribute('data-lnglat') || '').split(',').map(parseFloat);
      return { slug: p.getAttribute('data-pin'), label: p.textContent.trim(), name: p.getAttribute('aria-label'), lng: ll[0], lat: ll[1], pin: p };
    }).filter(function (r) { return isFinite(r.lng) && isFinite(r.lat); });
  }
  /* The region with the most races (a phone and a tablet): races join a region when one of its races is within
     REGION_KM, so a chain of nearby cities stays together and an ocean parts them. The largest region wins; on a tie, the
     one with the soonest race (the pins are in date order, as the list). A desktop's map, beside the list card, fits
     every race. */
  function desktop() { return matchMedia('(min-width: ' + token('--bp-desktop') + ')').matches; }
  function km(a, b) {
    var r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));   // the Earth's diameter, in km
  }
  function region(list) {
    if (list.length < 2 || desktop()) return list;
    var group = list.map(function (_, i) { return i; });
    function root(i) { while (group[i] !== i) i = group[i] = group[group[i]]; return i; }
    list.forEach(function (a, i) { list.forEach(function (b, j) { if (j > i && km(a, b) < REGION_KM) group[root(j)] = root(i); }); });
    var size = {}; list.forEach(function (_, i) { var g = root(i); size[g] = (size[g] || 0) + 1; });
    var best = null; list.forEach(function (_, i) { var g = root(i); if (best === null || size[g] > size[best]) best = g; });
    return list.filter(function (_, i) { return root(i) === best; });
  }
  function bounds(list) {
    var b = [[Infinity, Infinity], [-Infinity, -Infinity]];
    list.forEach(function (r) { b[0][0] = Math.min(b[0][0], r.lng); b[0][1] = Math.min(b[0][1], r.lat); b[1][0] = Math.max(b[1][0], r.lng); b[1][1] = Math.max(b[1][1], r.lat); });
    return b;
  }

  // ---------------------------------------------------------------- the style, from the tokens
  function style() {
    var water = token('--map-water'), land = token('--map-land'), lines = token('--map-lines'), label = token('--text-secondary');
    var name = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name']];
    var text = { 'text-color': label, 'text-halo-color': water, 'text-halo-width': 1 };
    return {
      version: 8, glyphs: GLYPHS,
      sources: { omt: { type: 'vector', url: TILES } },
      layers: [
        { id: 'land', type: 'background', paint: { 'background-color': land } },
        { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': water, 'fill-antialias': false } },
        { id: 'roads', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 6, filter: ['match', ['get', 'class'], ['motorway', 'trunk', 'primary'], true, false], paint: { 'line-color': lines, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.5, 12, 1.5] } },
        { id: 'states', type: 'line', source: 'omt', 'source-layer': 'boundary', minzoom: 3, filter: ['==', ['get', 'admin_level'], 4], paint: { 'line-color': lines, 'line-dasharray': [2, 2], 'line-width': 0.5 } },
        { id: 'countries', type: 'line', source: 'omt', 'source-layer': 'boundary', filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]], paint: { 'line-color': lines, 'line-width': ['interpolate', ['linear'], ['zoom'], 1, 0.6, 8, 1.4] } },
        { id: 'countries-label', type: 'symbol', source: 'omt', 'source-layer': 'place', maxzoom: 6, filter: ['==', ['get', 'class'], 'country'], layout: { 'text-field': name, 'text-font': ['Noto Sans Regular'], 'text-size': 11, 'text-transform': 'uppercase', 'text-letter-spacing': 0.08 }, paint: text },
        { id: 'cities-label', type: 'symbol', source: 'omt', 'source-layer': 'place', minzoom: 5, filter: ['==', ['get', 'class'], 'city'], layout: { 'text-field': name, 'text-font': ['Noto Sans Regular'], 'text-size': 11 }, paint: text }
      ]
    };
  }

  // ---------------------------------------------------------------- markers and clusters, as buttons
  function button(cls, label, name) {
    var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', name);
    var s = document.createElement('span'); s.textContent = label; b.appendChild(s); return b;
  }
  function offset() { return [0, length('var(--map-pin-dot)') / 2]; }   // the dot's centre on the coordinate
  function draw(list) {
    var src = map.getSource('races'), seen = {};
    map.querySourceFeatures('races').forEach(function (f) {
      var p = f.properties, key = p.cluster ? 'c' + p.cluster_id : p.slug;
      if (seen[key]) return; seen[key] = true;
      if (shown[key]) return;
      var el, at = f.geometry.coordinates;
      if (p.cluster) {
        var n = p.point_count;
        el = button('map-marker map-marker--cluster', String(n), n + ' races, zoom in');   // a count capsule: the number on the map, the whole name for assistive tech
        el.addEventListener('click', function () {   // fit the camera to the cluster's own races (MapLibre: Fit a map to a bounding box), so they always part
          src.getClusterLeaves(p.cluster_id, Infinity, 0).then(function (leaves) {
            camera('fitBounds', { bounds: bounds(leaves.map(function (l) { return { lng: l.geometry.coordinates[0], lat: l.geometry.coordinates[1] }; })), maxZoom: 9 });
          });
        });
      } else {
        var r = list.filter(function (x) { return x.slug === p.slug; })[0];
        el = button('map-marker', r.label, r.name);
        el.setAttribute('data-race', r.slug);
        if (r.pin.getAttribute('aria-current') === 'page') el.setAttribute('aria-current', 'page');
        el.addEventListener('click', function () { el.focus({ preventScroll: true }); r.pin.click(); });   // the pin's own way: Race detail on a phone, the pane on a desktop; the marker takes the focus a clicked button takes (MapLibre stops the mousedown that would give it, so inside the viewer's frame the page never had the keyboard and Escape went to the viewer; 2026-12-14)
      }
      shown[key] = new maplibregl.Marker(p.cluster ? { element: el, anchor: 'center' } : { element: el, anchor: 'bottom', offset: offset() }).setLngLat(at).addTo(map);   // a race's dot on its place; a cluster's capsule centred on its races
    });
    Object.keys(shown).forEach(function (k) { if (!seen[k]) { shown[k].remove(); delete shown[k]; } });
    // keyboard order follows the map's reading order, left to right
    var els = Object.keys(shown).map(function (k) { return shown[k].getElement(); }), box = map.getCanvasContainer();
    els.sort(function (a, b) { return a.getBoundingClientRect().left - b.getBoundingClientRect().left; });
    els.forEach(function (e) { box.appendChild(e); });
  }

  // ---------------------------------------------------------------- a chosen race (split-view.js marks its pin)
  function chosen(list, move) {
    var pin = frame.querySelector('.map-pin[aria-current="page"]');
    live.querySelectorAll('.map-marker[data-race]').forEach(function (m) {
      var on = !!pin && m.getAttribute('data-race') === pin.getAttribute('data-pin');
      if (on !== m.hasAttribute('aria-current')) { if (on) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current'); }
    });
    if (!pin || !move) return;
    var r = list.filter(function (x) { return x.slug === pin.getAttribute('data-pin'); })[0];
    if (r) camera('flyTo', { center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 5) });
  }

  // ---------------------------------------------------------------- the zoom buttons, the "i" and the credit
  function controls() {
    var z = document.createElement('div'); z.className = 'map-zoom'; z.setAttribute('role', 'group'); z.setAttribute('aria-label', 'Zoom');
    [['Zoom in', 'zoomIn'], ['Zoom out', 'zoomOut']].forEach(function (b) {
      var e = document.createElement('button'); e.type = 'button'; e.setAttribute('aria-label', b[0]);
      e.addEventListener('click', function () { camera(b[1], {}, '--dur-base'); }); z.appendChild(e);
    });
    var c = document.createElement('p'); c.className = 'map-credit';
    c.innerHTML = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
    c.id = 'map-credit';
    /* the "i" (a phone and a tablet; hidden on a desktop, where the credit shows in the corner): a disclosure button that
       shows the credit above it and hides it again; Escape or a tap on the map hides it too */
    var i = document.createElement('button'); i.type = 'button'; i.className = 'map-info';
    i.setAttribute('aria-label', 'Map data credits'); i.setAttribute('aria-expanded', 'false'); i.setAttribute('aria-controls', 'map-credit');
    function show(on) { i.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    i.addEventListener('click', function () { show(i.getAttribute('aria-expanded') !== 'true'); });
    live.addEventListener('keydown', function (e) { if (e.key === 'Escape' && i.getAttribute('aria-expanded') === 'true') { e.stopPropagation(); show(false); i.focus(); } });
    live.addEventListener('pointerdown', function (e) { if (!i.contains(e.target) && !c.contains(e.target)) show(false); });
    live.appendChild(z); live.appendChild(i); live.appendChild(c);
  }

  // ---------------------------------------------------------------- start, and the fallback
  function fail() {
    clearTimeout(timer);
    if (ready) return;
    try { if (map) map.remove(); } catch (e) {}
    if (live) live.remove();
    map = live = null; frame.removeAttribute('data-live');
  }
  function webgl() {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
  }
  function lib() {
    if (window.maplibregl) return Promise.resolve();
    return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = LIB; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  function build() {
    if (!window.maplibregl || !frame.isConnected) return fail();
    var list = races();
    if (!list.length) return fail();
    live = document.createElement('div'); live.className = 'map-live';
    frame.appendChild(live);
    controls();   // first, so the zoom capsule is measured with what floats over the map
    half = measure(list);
    var b = bounds(list);
    map = new maplibregl.Map({
      container: live, style: style(), bounds: b, fitBoundsOptions: { padding: padding(), maxZoom: 6 },
      attributionControl: false, boxZoom: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, maxPitch: 0
    });
    map.touchZoomRotate.disableRotation();
    map.scrollZoom.setZoomRate(1 / 40);   // a trackpad's pinch and two-finger scroll (ctrl+wheel, small deltas): 2.5 times MapLibre's 1/100, which felt sluggish on a laptop (designer, 2026-12-14); the mouse wheel keeps its own rate; both zoom around the pointer
    map.keyboard.disableRotation();
    map.getCanvas().setAttribute('aria-label', frame.getAttribute('aria-label') || 'Map of the filtered races');
    // a tile that fails is MapLibre's to retry; only the timeout decides that the map didn't come (TIMEOUT above)
    map.on('load', function () {
      map.addSource('races', { type: 'geojson', cluster: true, clusterRadius: 44, clusterMaxZoom: 9, data: {
        type: 'FeatureCollection', features: list.map(function (r) { return { type: 'Feature', properties: { slug: r.slug }, geometry: { type: 'Point', coordinates: [r.lng, r.lat] } }; }) } });
      map.addLayer({ id: 'races-hit', type: 'circle', source: 'races', paint: { 'circle-radius': 0, 'circle-opacity': 0 } });   // invisible: keeps the clustered source's tiles loaded, so its features can be read for the markers
      map.once('idle', function () {
        if (!map) return;
        clearTimeout(timer); ready = true;
        frame.setAttribute('data-live', '');
        fit(); frame.setAttribute('data-zoom', map.getZoom().toFixed(2));   // again now the frame is drawn at its final size (the label and the tab bar measured where they stand)
        draw(list); chosen(list, false);
        // a race already chosen (?race=): no recentring on it, which pushed the other races under the cards (2026-12-14); the fit
        // above frames every race, the chosen one too, in what the list card and the race card leave open
        map.on('moveend', function () { draw(list); frame.setAttribute('data-zoom', map.getZoom().toFixed(2)); });   // the zoom, readable from outside (scripts/check_live_map.mjs reads it after real wheel and clicks)
        map.on('movestart', function (e) { if (e.originalEvent) touched = true; });   // a drag, a pinch, the wheel, the keyboard
        var again = null;
        map.on('resize', function () { if (touched) return; clearTimeout(again); again = setTimeout(fit, 150); });   // a window resized or turned: frame the races again, until a person has moved the map
        map.on('idle', function () { draw(list); });   // once a new zoom's tiles are in, the clusters are that zoom's
        var watch = new MutationObserver(function (ms) {
          if (ms.some(function (m) { return m.target.classList.contains('map-pin'); })) chosen(list, true);
        });
        frame.querySelectorAll('.map-pin').forEach(function (p) { watch.observe(p, { attributes: true, attributeFilter: ['aria-current'] }); });   // the static pins only: the markers' own marks never call back
        /* the filters: the map fits the filtered races at load, and only there (2026-12-15, Lesson 11 final check). Every
           filter change reloads Race browse through Loading, so the map is built for the new result set and frames it
           without moving; an animated refit in place (2026-12-14) could never run in the product, so it went. */
      });
    });
  }
  function start() {
    if (started) return; started = true;
    if (!webgl()) return;   // the static map stays
    timer = setTimeout(fail, TIMEOUT);
    lib().then(build, fail);
  }
  // only once the frame is on screen: a phone's Map view is hidden until chosen
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); } });
    io.observe(frame);
  } else start();
})();
