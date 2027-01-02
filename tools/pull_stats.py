"""How much each limited Resonator is pulled, from WuWa Tracker's public page for each banner (wuwatracker.com).

python tools/pull_stats.py            (the pages not fetched yet, and the banner running now, then the table)
python tools/pull_stats.py --offline  (the table from the pages already fetched)

It keeps what each page says in %LOCALAPPDATA%/wuwa_krillion_pulls/stats.json, and prints each Resonator's reach: the
copies a run gave per 100 players active then (the most any banner within ACTIVE days of it drew, so a banner few
turned up for counts as one), its debut's, its reruns' and, its older runs faded by half each half-life, its whole.
What ranks a Resonator is the middle half-life; the ranks at the others show how far that choice matters.
Only the pages are read, never /api (robots.txt).
"""
import json
import os
import re
import sys
import time
import urllib.request
from datetime import date
from pathlib import Path

PAGE = "https://wuwatracker.com/tracker/stats/{}"
KEPT = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "wuwa_krillion_pulls" / "stats.json"
# the kinds of banner (cardPoolType) that feature Resonators: featured, a new player's choice, a collab, Starpath Reverbs
FEATURED, CHOICE, COLLAB, REVERBS = 1, 8, 10, 12
PAUSE = 1.5  # s between pages
ACTIVE = 60  # days each way a banner's active players are taken from
SAME_RUN = 7  # days between two pages that are one run: the tracker splits a few
HALF_LIVES = {"1y": 365, "2y": 730, "never": None}
# given away in their version's event, so hardly pulled: their figures say nothing of how known they are
GIVEN = {"Xiangli Yao", "Rebecca"}


def page_data(banner: int) -> str:
    """the data a page is drawn from, its scripts' chunks joined"""
    asked = urllib.request.Request(PAGE.format(banner), headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(asked, timeout=60) as answer:
        html = answer.read().decode("utf-8")
    chunks = re.findall(r'self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)', html)
    return "".join(json.loads(c) for c in chunks)


def value(data: str, key: str):
    """the JSON value after the first `"key":`"""
    at = re.search(rf'"{key}":', data)
    if not at:
        raise ValueError(f"no {key} on the page")
    return json.JSONDecoder().raw_decode(data, at.end())[0]


def fetch() -> dict:
    kept = json.loads(KEPT.read_text(encoding="utf-8")) if KEPT.exists() else {}
    KEPT.parent.mkdir(parents=True, exist_ok=True)
    today = date.today().isoformat()
    banners = value(page_data(100001), "featuredBanners")
    for b in banners:
        key, end = str(b["bannerId"]), b["endDate"][:10]
        if b["cardPoolType"] not in (FEATURED, CHOICE, COLLAB, REVERBS) or b["startDate"][:10] > today:
            continue
        if key in kept and kept[key]["fetched"] > end:
            continue
        time.sleep(PAUSE)
        data = page_data(b["bannerId"])
        # the 5★ histogram: the item counts that stand beside "rarity":5
        five = re.search(r'"rarity":5,"itemNameHistogram":', data)
        kept[key] = {"kind": b["cardPoolType"], "start": b["startDate"][:10], "end": end, "fetched": today,
                     "featured": [c["name"] for c in b["rateUp"]["5stars"]], "users": value(data, "totalUsers"),
                     "pulls": value(data, "totalPulls"),
                     "five": json.JSONDecoder().raw_decode(data, five.end())[0] if five else {}}
        KEPT.write_text(json.dumps(kept, ensure_ascii=False, indent=1), encoding="utf-8")
        print(key, kept[key]["featured"], kept[key]["users"], file=sys.stderr, flush=True)
    return kept


def table(kept: dict) -> list[dict]:
    """each limited Resonator's figures, the furthest reach first"""
    today, found = date.today(), {}
    days = lambda text: date.fromisoformat(text).toordinal()
    size = [(days(b["start"]), b["users"]) for b in kept.values() if b["kind"] in (FEATURED, COLLAB)]
    for b in sorted(kept.values(), key=lambda b: b["start"]):
        active = max(users for start, users in size if abs(start - days(b["start"])) <= ACTIVE)
        for name in b["featured"]:
            r = found.setdefault(name, {"name": name, "debut": b["start"], "runs": [], "choice": 0.0, "copies": 0})
            copies = b["five"].get(name, 0)
            r["copies"] += copies
            run = {"start": days(b["start"]), "end": days(b["end"]), "reach": 100 * copies / active}
            if b["kind"] in (CHOICE, REVERBS):
                r["choice"] += run["reach"]
            elif r["runs"] and run["start"] - r["runs"][-1]["end"] <= SAME_RUN:
                r["runs"][-1].update(end=run["end"], reach=r["runs"][-1]["reach"] + run["reach"])
            else:
                r["runs"].append(run)
    rows = list(found.values())
    for r in rows:
        r["idle"] = max(0, today.toordinal() - r["runs"][-1]["end"])
        for name, half in HALF_LIVES.items():
            fade = lambda run: 0.5 ** ((today.toordinal() - run["start"]) / half) if half else 1
            r[name] = sum(run["reach"] * fade(run) for run in r["runs"])
    rated = [r for r in rows if r["name"] not in GIVEN]
    for name in HALF_LIVES:
        for rank, r in enumerate(sorted(rated, key=lambda r: -r[name]), 1):
            r["rank " + name] = rank
    return sorted(rated, key=lambda r: -r["2y"]) + [r for r in rows if r["name"] in GIVEN]


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    stats = json.loads(KEPT.read_text(encoding="utf-8")) if "--offline" in sys.argv else fetch()
    print(f"{'Resonator':20}{'debut':>12}{'reach':>7}  {'reruns':16}{'choice':>7}{'copies':>9}{'idle':>6}   whole at "
          + "".join(f"{name + ' (rank)':>14}" for name in HALF_LIVES))
    for r in table(stats):
        again = " ".join(f"{run['reach']:.0f}" for run in r["runs"][1:])
        ranks = "".join(f"{r[name]:>8.0f} ({r.get('rank ' + name, '-'):>2}) " for name in HALF_LIVES)
        print(f"{r['name']:20}{r['debut']:>12}{r['runs'][0]['reach']:>7.0f}  {again:16}{r['choice']:>7.1f}{r['copies']:>9}"
              f"{r['idle']:>6}           {ranks}")
