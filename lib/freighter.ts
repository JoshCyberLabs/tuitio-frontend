// The one place Freighter is loaded. A dynamic import keeps the wallet code out
// of the initial bundle; the module system caches it after the first call.

export function loadFreighter() {
  return import("@stellar/freighter-api");
}
