import { Group } from "../group.js";
import { rarity, things } from "../model.js";
import { Rarity } from "../tiers.js";

// what an event is, each a parent of its events: the Events menu's Permanent or Limited, or a game mode (endgame's
// among them) or a domain; then what the Events menu's tag says it has you do, one for a whole series
export const ActivityType = things(Group.ActivityType, {
  PermanentEvent: ["Permanent Event", [], "Permanent"],
  LimitedEvent: ["Limited Event", [], "Limited", "Limited-Time Event", "Time-Limited Event"],
  GameMode: ["Game Mode", [], "Mode"],
  Endgame: ["Endgame", [], "Endgame Mode", "End Game"],
  Domain: ["Domain"],
  ...rarity(Rarity.Uncommon, {
    LoginEvent: ["Login Event", [], "Login"],
  }),
  ...rarity(Rarity.Rare, {
    CombatEvent: ["Combat Event", [], "Combat"],
    LeisureEvent: ["Leisure Event", [], "Leisure"],
    ExplorationEvent: ["Exploration Event"],
  }),
  ...rarity(Rarity.Elusive, {
    CommissionEvent: ["Commission Event", [], "Commission"],
    PlatformingEvent: ["Platforming Event", [], "Platforming"],
  }),
});
