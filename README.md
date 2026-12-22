# OmniBinder 13.3 • Football careers

## Play

Open [the live game](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#tour) or extract the entire ZIP and open `dist/index.html` in a browser. Keep the media, charts, flags and font folders together. There is no build step, sign-in or package installation. The Windows launcher in the ZIP opens the same file.

For a stable local save location, open a terminal in this directory and run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist`. On Windows you can use `py -m http.server 8000 --bind 127.0.0.1 --directory dist`. Visit [the local game](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Local file storage varies by browser.

## Keep your collection

Use **More → Save & load**. The game still uses the original browser storage key, `omnibinder1`. Open the same web address in the same browser profile to keep existing progress. Local files, a local server and the hosted site have separate storage. There is no cloud sync.

1. Use **Download backup** on the device that holds your progress. Keep the JSON file separate from the game ZIP.
2. On another device or after changing addresses, use **Load backup**. Check the card and currency totals before confirming **Replace & load**. A text option is available when the browser blocks downloads.
3. **Review previous save** restores the snapshot from before the last import. Importing again replaces this recovery copy. Reset removes both browser copies. Keep a downloaded backup.
4. If two tabs are open, the older one warns before it can overwrite a newer save. Download any progress you need, then reload. Private browsing and clearing site data can remove browser saves.

## Football XI

Open [Football XI](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#football). Choose a League Two side to receive your opening squad. Use **Squad** to inspect a card, compare replacements and change the starting XI. Under **Scout**, filter by **Artwork → Photograph** or open a missing player and select **Track recruitment**. Earn scout credits through matches and the permanent career path. You can recruit your target directly.

**Position leaders** shows each unit's leading card. The thresholds below award one, two and three points to the listed attribute, within the existing combined bonus cap. An individual player must reach a threshold. The first player to reach rank II in each unit unlocks that position's five-card pack. Rank III awards a separate honour to every qualifying player.

| Position | Career statistic | I | II | III | Attribute |
| --- | --- | ---: | ---: | ---: | --- |
| Goalkeeper | Clean sheets | 5 | 15 | 30 | Reflexes |
| Defender | Tackles plus interceptions | 50 | 150 | 300 | Tackling |
| Midfielder | Assists | 8 | 25 | 50 | Vision |
| Forward | Goals | 15 | 50 | 100 | Finishing |

**Paths** shows the prerequisites for each expedition. Win 25 matches with a club to unlock that club's loyalty pack once. The pack stays tied to the club even after a job change. See **Rewards** for all 19 pack types and the 118 permanent milestones.

Select a player to see the personal trophy cabinet, the minutes that qualified them and their achievement history. The artwork and base grade stay independent of earned honours. The 2024/25 squads may use photographs taken in other seasons. See [football sources and image licences](dist/football-art/credits.txt). Cards without a suitable photograph use a club shirt.

Run `node tests/legacy-xi.test.cjs` from the project root to test the 13.1 migration, new reward pools, expedition progress and match reports.

## Play the Darts Tour

Open the [career dashboard](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#tour). Choose a free starter or sleeve a player, then try the Wigan Open. Your player throws automatically. Change scoring lanes and preferred doubles between throws. Use Focus for one visit per leg. The draw, turn, score, gear and tactics are saved.

**Calendar** shows the 27 events, their entry conditions, hosts and formats. **Rankings** compares the selected player with 127 simulated rivals. **Players** lets you switch between sleeved cards outside an active draw. **Rewards** shows the career path and unopened packs. The dashboard also links to player records, mastery, expeditions, season history, the title gallery and the Darts binder.

### How to qualify

| Event | Entry in this game |
| --- | --- |
| Wigan Open, Minehead Classic, Leicester Challenge | Open from the start |
| Development Tour and Challenge Tour | 15 Darts Career Points (DCP). Win three events on either circuit with the same card to earn a Tour Card. |
| Q-School | 90 DCP without a current Tour Card. Both finalists receive a card for the current season and the next. |
| Players Championship and Rotterdam Invitational | Active Tour Card |
| European Tour | Active Tour Card and £2,000 in Players Championship ranking earnings this season |
| UK Open | Active Tour Card or a feeder title with this player |
| European Championship | Active Tour Card and £12,000 in European Tour ranking earnings this season |
| Players Championship Finals | Active Tour Card and £4,000 in Players Championship ranking earnings this season |
| World Matchplay and World Grand Prix | Active Tour Card and world top 16 or next 16 on the ProTour |
| Grand Slam of Darts | Active Tour Card and a ProTour, European Tour or ranking major title this season |
| Premier League Finals | Active Tour Card and world top eight |
| Palace qualifier | 300 DCP and 50 tour points |
| World Darts Championship | World top 40, next 40 on the ProTour, a ranking major this season or a Palace qualifier win this season |

Each player has a separate career. Tour Card status on the real-world roster is for reference. Each in-game professional status is earned with the selected player. The calendar is self-paced. Event sizes, qualifying rules, purses and match lengths are adapted for the game. The calendar includes invitations and fictional events. All ages can play the feeder circuits with any eligible card.

- In a tournament you keep your player until elimination or victory. Equip any of the 20 venues for +2 consistency. The host card also adds +2 finishing. The game preselects the host if you own it. A venue is optional.
- The World Grand Prix uses double-in and double-out. Worlds has 128 entrants and 32 seeds. The first six rounds are first to two legs. The final requires two sets of two legs.
- Prize money is a career statistic. Only the best prize per ranking event per season counts towards the standings. The world table uses this season and the previous one. The ProTour table uses this season. Rival totals are simulated benchmarks. The game does not use a live PDC feed.
- Advance in **Season history** after 24 tournament matches across your players or a World Championship victory. Finish ongoing draws, legs and cups first. A holder in the top 64 retains a Tour Card for the next season. There is no real-time expiry. Cards, title prints, mastery, DCP and journals survive the change of season.

### Career points and packs

Completing a match earns 5 DCP. A win adds 10. Advancing into a quarter-final adds 15 and advancing into a semi-final adds 25. Starting in one of these rounds pays no entry bonus. Titles add 50, ranking major titles add 100 and a world title adds 250. A match decided over several legs counts once. Each leg still earns competition and player experience, plus venue and event experience where applicable.

There are 40 fixed rewards through 100,000 DCP, including venue cards and seven commemoratives. Coins or mastery packs follow every 5,000 DCP. The separate tour points total rewards tournament match wins and helps with Palace qualification. A venue you already have pays 25 ink. First streaks of 3, 5, 8, 12 and 20 match wins give each player one-time binder mastery awards. Losing resets only the current streak.

| Pack | Earned through | Contents |
| --- | --- | --- |
| Darts Career | Every 12 completed matches | Three cards including a Common to Rare player, prioritising missing players |
| Professional Tour | Three Development titles, three Challenge titles or two Players Championships | Three cards including a Rare player and a venue |
| Elite Darts | Every 40 matches and the first European Tour title | Four cards including an Epic player with a foil |
| Major Championship | First win at each of the six ranking majors | Four cards including a premium Epic player and another Rare player |
| World Championship | First world title and first Dynasty | Five cards including two Rare players and a premium player with a 96% Epic and 4% Icon split |
| Exclusive Mastery | First player at level 10, first Immortal, and reaching 8, 24, 64 or 128 prints | Five cards including a Prismatic Epic player and a second foil player |

The 12 and 40 match cycles include defeats. Tournament and mastery milestones pay once per collection. Additional packs at marked DCP milestones are listed in the [reward locker](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#dart-rewards). There are no entry fees, paid shortcuts or daily deadlines.

### Your player's story

**Player record** lists average, best checkout, streaks, results, earnings, ranked peak, levels and achievements. **All matches** shows previous opponents, venues, scores and DCP. Personal training develops skills under 90 over the first 12 level-ups, up to 18 points for a weaker skill. Player level 5 adds one consistency and venue level 3 adds one finishing at that host. All ratings cap at 100.

[The print gallery](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#arena-titles) tracks eight achievements for each of 147 cards. Tour Card Holder, Professional Champion, European Champion, Major Champion, World Champion, Grand Slam, Dynasty and Immortal each record the event, venue, season and a career snapshot when earned. Select an earned print to equip it. Only one title bonus applies, worth at most two points per skill. The original grade and finish stay active. World winners also receive a special page inside the Darts binder. Repeat victories add to that player's record. Additional prints never inflate base completion.

- **Grand Slam** requires the UK Open, World Matchplay, World Grand Prix, Grand Slam of Darts and Worlds on one card.
- **Dynasty** requires three world titles on one card.
- **Immortal** requires the seven earlier titles, all six ranking majors, player level 10, peak world number one, and level 3 at five venues and five tournaments.
- [Career expeditions](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#dart-paths) record results automatically. Finish each unlocked quiz to claim its commemorative and open the next branches. One branch asks you to play three different cards.

### Upgrading an older game

Open your original address in the same browser, or load an exported backup. Existing collections, cards, finishes, previous editions, competition records, trophies, unused packs and active matches remain in the save. Darts mastery already achieved is protected. Season one honours previously unlocked events by invitation. Normal qualification applies in subsequent seasons. World Champion records and retained tournament results restore provable awards. Earlier saves kept only 20 recent tournament results and did not retain every per-player match. New journals, prize money and DCP start with 12.3. Earlier totals stay available, with no invented match details or duplicate pack payouts.

### Darts data and artwork

The 202 cards include 147 playable players, 20 venue cards, 12 tournament cards, 12 equipment cards and 11 checkout diagrams. The December ranking snapshot and the 2026 post-Q-School list overlap by 117 names. The binder includes all 128 players on both lists, plus eight historical players. Player ratings are game estimates. The data includes 95 main-tour averages and 51 first-nine figures. The game also uses historical profiles, relative ranking, estimated styles and individual ratings for additional players.

There are 98 player photographs and 49 individual illustrated jerseys. All 20 venues use local photographs. Some cards represent a host town. Eight tournament cards use photographs and four use original event graphics. Checkout diagrams share the board's scoring coordinates. See [Darts credits](dist/dart-art/credits.txt) for new assets, transformations, attribution and venue sources. Original asset files are retained. Older equipment pictures and the existing Ted Hankey picture lack a verified reuse licence in the original metadata. Review any third-party rights before redistributing artwork.

## Manage a five-a-side team

1. Choose **Play → Club 5v5** or [open the football hub](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#5v5). Each of the 53 clubs can play. The eight grounds count towards collecting and expeditions.
2. Sleeve five distinct originals across any binder to unlock a one-time free Academy pack. Open it and sleeve the five clubs. You can skip this if you already have five different clubs sleeved.
3. Enter a friendly at Rookie, Elite or Titan difficulty, or try the three-round Five Cup. Select five different clubs. Tap a position to swap clubs, change a finish or use **Best five** to optimise role fit. Keeping, defence, passing, pace and finishing reflect estimated club strengths. These are game ratings. Each rarity step adds half a point and a finish adds up to three points to one attribute.
4. Watch your lime team attack to the right. Press high to contest possession at an energy cost, or sit deep to defend a lead. Choose which wing gets the ball more often. Check the opponent, adjust tactics and restart play at half-time. Level matches go to penalties. Use **Save & exit** to return later. You can keep one unfinished match in each competition.
5. Review goals, assists, saves and shots after the game. Wins pay one to three coins plus ink, career XP and competition XP. Earn specialist packs on your first win, at level 2, every fifth level and on winning the cup. The six football achievements unlock commemorative cards. Losses grant practice XP.

## Expeditions and career

- [Binder hunts](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#hunts) cover the 50 subject binders. Choose a route, track it or wishlist the missing cards. Sleeve the named originals and solve its quiz to earn a commemorative, career XP and a three-level bonus in the matching binder.
- [Arena challenges](https://omnibinder-84216.beneficialzebra512.chatgpt.site/#arena-routes) use your saved Darts and Football results. Some also require specific cards. For **Hillsborough hero**, sleeve Sheffield Wednesday and Hillsborough, win a match with Wednesday playing in your five, then answer the quiz. Either order works for the win and the ground.
- Each Arena quiz adds 40 XP to its competition. The first 200 competition XP also grant one binder level per 100 XP. Bonus levels stop at 99. Gold at 100 still requires all original cards, Silver editions for half the binder and special finishes on a quarter. Claim milestones from **Mastery**.
- The passport now holds 160 routes. Your original 80 routes, prior commemorative IDs, card art and museum placements carry forward. Look under **Career** for progress in both sports. Ready quizzes and earned packs appear in **Home → Rewards**. The archived battle totals still count.
- Darts 501 and Club 5v5 are playable. **OmniArena_Competition_Plans.md** describes potential future competitions for the other collections.

## Manage your first leg

1. Open **Play → Darts World Tour → Enter World Tour**. If you have no player, choose one free common starter or sleeve an eligible pull. Players, Legends and Tour stars can compete. One equipment card and one owned finish may be selected.
2. Enter a World Tour draw. All matches require at least two winning legs.
3. Choose the scoring lane and preferred double. Cards throw autonomously. **Focus** tightens grouping once per leg. **Pause** lets you advance by one dart. The ring shows the next target and the dart tip indicates the actual hit. **Visit log** shows past scores.
4. A legal double, including the inner bull, ends the leg. Overshooting, leaving one or finishing on a single or treble restores the score at the start of the visit. A win in at most 18 darts with no busts counts towards perfect wins.
5. **Save & exit** returns to the hub. Resume from **Play**. Career points, packs, titles and mastery are detailed above.

## Files and tests

- `dist/arena.js` registers each competition by binder number. It handles mastery, cup progression, rewards, career counters, commemoratives and the hub.
- `dist/five.js` runs the seeded football simulation. `dist/football.js` and `dist/football.css` provide the match interface, team editor, club records and validation. `dist/trials.js` defines the original 70 extra routes, their objectives and links with mastery.
- `dist/tour-cards.js` adds the ranked roster, venues and original illustrations. `dist/tour-engine.js` handles draws, progress, rewards and save checks. `dist/tour.js` and `dist/tour.css` provide the calendar, roster, cabinet, locker and special binder pages.
- `dist/dart-career.js` handles player careers, rankings, qualification, match settlement, seasons and migration. `dist/dart-paths.js` defines the ten new branching routes. `dist/arena-prints.js` keeps a separate register of competitive achievements for individual cards.
- `dist/dart-desk.js` and `dist/career123.css` provide the responsive career screens. `dist/dart-assets.js` and `dist/dart-art.js` connect the roster to local images and flags.
- Each 18-value journal entry records season, event, venue, rival, difficulty, result, DCP, prize, world position, round, tournament win, both leg totals, both set totals, average in hundredths, checkout and UTC day. The leg totals in set play represent the deciding set.
- `dist/darts501.js` contains the independent scoring model, targeting, checkout routes, opponents and player attributes.
- `dist/oche.js` draws the board and landing positions as vector graphics. `dist/darts.js` connects the simulation, team selection, controls, records and save validation.
- `dist/saves.js` handles local storage and backup review. `dist/arena.css` includes compact layouts and reduced motion.
- `dist/game.js` and the other original modules retain the collection, album pages, expeditions, league, campaign and pack flow. Original credits are in the game and in `dist/flags/NOTICE.txt` and `dist/charts/credits.txt`.
- With Node 20 or later, run `node tests/tour.test.cjs`, `node tests/arena.test.cjs`, `node tests/darts-audit.test.cjs` and `node tests/football.test.cjs`. The tests use disposable in-memory collections. No website session or real save is read.

## Release checks

The scripted path starts with a Common card and controls target accuracy to exercise every draw and award, including three world titles and Immortal. Its 133 matches are a test scenario. Normal play has variable outcomes. A separate 120-loss test checks both recurring pack cycles, plus the one-off mastery award. The audit tests 8,232 combinations of grade-bearing players, prints and finishes, 1,200 pack draws and 50,400 simulated legs. The general darts suite covers a further 36,000 legs. Both use the same 501 engine as the game.

## Darts references

- [2026 PDC Tour Card holders after Q-School](https://dartsnews.com/pdc/here-are-the-128-pdc-tour-card-holders-for-2026-after-q-school-led-by-luke-littler-luke-humphries-gian-van-veen-and-michael-van-gerwen)

- [DartsKing Order of Merit top 128](https://dartskinglive.app/en/players/), checked on 19 December 2026
- [OcheData 2026 averages and player statistics](https://ochedata.com/stats/averages)
- [PDC calendar](https://www.pdc.tv/calendar/) and [European Tour](https://www.pdc.tv/tournaments/pdc-protour/european-tour)

- [PDC rules of darts](https://help.pdc.tv/play-darts/rules-of-darts)
- [WDF playing and tournament rules](https://site.dartswdf.com/wp-content/uploads/2020/05/2018-02-28_WDF_Playing_and_Tournament_Rules_rev20.pdf)
- [PDC analysis of scoring in the Premier League](https://w.pdc.tv/news/2025/02/20/stats-analysis-180s-records-set-be-shattered-2025-premier-league/)
- [PDC form guide](https://www.pdc.tv/news/2025/12/08/form-guide-littler-dominant-ahead-alexandra-palace-return)
