import { Rarity, TIERS } from "./data/tiers.js";

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function box(cls: string, ...kids: (Node | string)[]): HTMLDivElement {
  const node = document.createElement("div");
  node.className = cls;
  node.append(...kids);
  return node;
}

export function button(text: string, cls: string, onClick: () => void): HTMLButtonElement {
  const b = el("button", text);
  b.className = cls;
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

/** A dropdown that looks as the buttons do: `label` and what is picked, opening the options under it. A click outside
 * or Escape closes it. Picking the same again counts too. */
export function dropdown<T extends string>(
  label: string, options: readonly T[], value: T, pick: (option: T) => void,
): HTMLElement {
  const head = button("", "dropdown-head", () => open(!node.classList.contains("open")));
  const items = options.map((option) => button(option, "", () => {
    open(false);
    value = option;
    show();
    pick(option);
  }));
  const node = box("dropdown", head, box("dropdown-list", ...items));
  const show = (): void => {
    head.replaceChildren(label, el("b", value));
    items.forEach((item, i) => item.setAttribute("aria-pressed", String(options[i] === value)));
  };
  const open = (on: boolean): void => {
    node.classList.toggle("open", on);
    head.setAttribute("aria-expanded", String(on));
  };
  // pressed, it leaves the focus where it was, as the corner buttons do
  node.addEventListener("mousedown", (e) => e.preventDefault());
  document.addEventListener("pointerdown", (e) => node.contains(e.target as Node) || open(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") open(false);
  });
  show();
  open(false);
  return node;
}

/** a link to another site, opening in a new tab, with the mark for it after */
export function outLink(text: string, href: string): HTMLAnchorElement {
  const a = el("a", text);
  a.className = "out-link";
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  a.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9'
    + 'M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>');
  a.setAttribute("aria-label", `${text} (opens in a new tab)`);
  return a;
}

/** a menu over the dimmed page: its title, what else its head holds, a × and `body`; a click outside closes it too,
 *  and presses a corner button it lands on, but for the one that opened it (`cls`-open) */
export function menu(cls: string, title: string, inHead: Node[], ...body: Node[]): HTMLDialogElement {
  const dialog = el("dialog");
  dialog.className = `picker ${cls}`;
  const close = button("×", "picker-close", () => dialog.close());
  close.setAttribute("aria-label", "Close");
  dialog.append(box("picker-head", box("picker-title", title), ...inHead, close), ...body);
  // a click on the backdrop, outside the panel
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    dialog.close();
    const under = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>(".icon-toggle");
    if (!under?.matches(`.${cls}-open`)) under?.click();
  });
  return dialog;
}

/** A corner button: `draw` its icon, and its label and tooltip from `label`, again after each click. */
export function iconToggle(
  className: string, label: () => string, draw: () => string, click: () => void,
): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `icon-toggle ${className}`;
  const show = (): void => {
    b.setAttribute("aria-label", label().split("\n")[0]!);
    b.title = label();
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${draw()}</svg>`;
  };
  // pressed, it leaves the focus where it was: the answer box, during a question
  b.addEventListener("mousedown", (e) => e.preventDefault());
  b.addEventListener("click", () => {
    click();
    show();
    b.blur();
  });
  show();
  return b;
}

/** an element coloured by its tier through --tc, which the sheet reads */
export function tinted<T extends HTMLElement>(node: T, rarity: Rarity): T {
  node.style.setProperty("--tc", TIERS[rarity].color);
  return node;
}
