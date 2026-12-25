declare global {
  interface Window {
    /** set by GoatCounter's script (index.html); missing until it loads, or where it is blocked */
    goatcounter?: { count?: (hit: { path: string; event: boolean; no_session: boolean }) => void };
  }
}

/** count one `event` on GoatCounter, every time it happens rather than once a visitor */
export function count(event: string): void {
  window.goatcounter?.count?.({ path: event, event: true, no_session: true });
}
