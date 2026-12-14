import type { Entry } from "../model.js";
import { Thing } from "../thing.js";
import { Rarity } from "../tiers.js";

// WavesLine's chat bubbles and backgrounds past the defaults (the 3.8 ChatBubble text: 8081 bubbles, 8082 backgrounds)
export const CHAT_BUBBLES: Entry[] = [
  {
    thing: Thing.TheDavidMartinezChatBubble, name: "The David Martinez", base: Rarity.Legendary,
    aliases: ["The David Martinez Chat Bubble"],
  },
];
export const CHAT_BACKGROUNDS: Entry[] = [
  { thing: Thing.IMissYouAllTheTime, base: Rarity.Legendary },
];
