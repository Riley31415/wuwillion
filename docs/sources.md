# Sources

An upcoming version comes from Kuro's announcements and Version Preview until its datamine replaces them. The 4.0 data
is from the live 4.0.8 build (Dec 22 2026). A price that no source gives is left out.

| Data | Source |
|------|--------|
| Game tables (quests, items, regions, events, crafting, dialogue, 4.0's weapons and echoes, and the effects and descriptions noted on dishes, consumables, weapons, statuses, enemies, regions and factions) | The public datamine at github Arikatsu/WutheringWaves_Data, a branch for each version |
| Enemies' elements | The live build's `MonsterInfo` table and its text, by wuwa_extract (see [Enemies](enemies.md)) |
| Tower, Matrix and Wastes seasons | The same datamine's floor, wave and token tables |
| Weapons, sonata sets, bosses, echoes | encore.moe's weapon, echo and monster lists, checked against nanoka |
| Skills, Outros, movement kits | encore.moe's and nanoka's character text |
| Forte resources | The live build's kit text, every Resonator's, by wuwa_calc's `extract/look.py <resonator> text`; what the forte bar draws, the client's `SpecialEnergyBar*` classes |
| Kits, stats, 500% attacks | phrololab's kits and encore.moe's stat names |
| Phantom echoes | The datamine's item access paths, then the wiki's event and store pages and Game8's phantom list |
| Skins and accessories | encore.moe's character and item data, and gamewith's accessory list |
| Banners | The fandom wiki's Convene list, and Kuro's Version Preview for 4.0's |
| How well known limited 5★ Resonators are | WuWa Tracker's page for each banner, by `tools/pull_stats.py` (see [Rarity](rarity.md#limited-5-resonators)) |
| Companion Stories, factions, dishes, ingredients, supply packs, exploration challenges | The wiki's page for each |
| Where Resonators are from and live | The fandom wiki's resonator list and encore.moe's profiles |
| Game modes | prydwen's, bluestacks' and game8's guides; which events are one, the wiki's event pages and event guides |
| Collaborations | Announcements, news coverage and the Huiji wiki's collab list (联动列表); the fandom wiki's Collaboration Events for Twitch and pixiv |
| Marketing material | The titles on the official YouTube channel, the official site's news, and the official X and Facebook accounts; which other site carries what, the uploads of IGN, PlayStation, Xbox and The Game Awards, and the fandom wiki's galleries. Kuro lists Instagram and Reddit as official too, but their posts could not be read: they are taken to carry the drip posts |
| Exploration | wuthering.gg's map markers and the wiki's Exploration page |
| Speedrunners and content creators | Everyone on WuWaFlex's boards (its public leaderboard files) and speedrun.com, named as they write it; YouTube and Bilibili searches, and CreatorDB's and SponsorRadar's lists of sponsored creators; creators' rarities start from their YouTube subscribers (the tiers are in `community-member.ts`) |
| Dataminers and leakers | Who r/WutheringWavesLeaks' post titles credit ("via ..."), three posts or more, rqx from its comments, and the owners of the game's data and key repositories on GitHub |
| Model bodies | The datamine's asset paths (FemaleS, FemaleMS, FemaleM, FemaleXL and the male ones); an NPC's from its model, cutscene animation or level entity, none where these name no body (Satoris, Muyu) |
| NPC Resonators' main quests and ages | The 4.0.8 build's dialogue, by the quest that plays each scene (one no quest file names, by the scenes around it), and its quest summaries |
| Music | The official label's releases on MusicBrainz, checked against Apple Music; the in-game radio's tracks and albums from the datamine's Phonograph tables |
| Purchases | Names from encore.moe's items and the datamine's paid goods; prices from the PS Store, the wiki's Bundles page and top-up guides |

The wiki used for checks is https://wutheringwaves.wiki.gg/. When a page cannot be fetched automatically, use
[the browse tool](tools.md#browse-tool-toolsbrowsepy).
