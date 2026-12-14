/* The live map's network, blocked in the build's browser checks (Lesson 11, 2026-12-07): check_overflow, check_focus and
   check_docs_stages measure Race browse with the static map and its pins, the fallback, never the live map, so a
   network hiccup or a tile server change can't move what they measure. scripts/check_live_map.mjs is the one check
   that loads the live map. */
export const MAP_HOSTS = ['*cdn.jsdelivr.net/npm/maplibre-gl*', '*tiles.openfreemap.org*'];
