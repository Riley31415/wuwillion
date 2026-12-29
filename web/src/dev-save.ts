/** on our dev server (tools/dev.py serves 127.0.0.2), never on a copy hosted anywhere */
export const DEV = location.hostname === "127.0.0.2";
const KEY = "wuwillion.dev";

/** what the dev menu (dev.ts) and the dropdown beside it keep between visits, one object for both, so neither
 *  saves over another; empty off the dev server */
interface DevSave {
  open?: boolean;
  /** the event picked (events.ts), if not the real one */
  event?: string;
}
export const devSave: DevSave = {};
try {
  if (DEV) Object.assign(devSave, JSON.parse(localStorage.getItem(KEY) ?? "{}"));
} catch {
  // an unreadable save just means the menu starts closed
}
/** Keep `fields` with the rest. */
export function saveDev(fields: DevSave): void {
  Object.assign(devSave, fields);
  localStorage.setItem(KEY, JSON.stringify(devSave));
}
/** Clear all the site has saved but the event picked. */
export function clearSaves(): void {
  localStorage.clear();
  localStorage.setItem(KEY, JSON.stringify({ event: devSave.event }));
}
