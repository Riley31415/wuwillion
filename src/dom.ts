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

/** an element coloured by its tier through --tc, which the sheet reads */
export function tinted<T extends HTMLElement>(node: T, rarity: Rarity): T {
  node.style.setProperty("--tc", TIERS[rarity].color);
  return node;
}

/** where the dev menu keeps its state, read at startup to reopen it if it was left open */
export const DEV_KEY = "wuwillion.dev";
