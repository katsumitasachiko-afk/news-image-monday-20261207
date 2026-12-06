# Monday 7 December 2026 — research and editorial plan

**Research complete: seven selected reports with verified source-displayed Monday dates, one verified reserve, ten candidate articles opened.** Lead: Zelenskyy's UK visit and scheduled Monday meetings. Reporting frozen at **2026-12-06T17:24:06Z = Monday 7 December 00:24:06 WIB**. This research-only document was saved as a skeleton first and filled progressively; no build code was written.

## Competition and exact gate

- Competition: **Today's News in One Image: sum up Monday 7 December 2026 in a single page**; [bounty](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202).
- Slug: `u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202`.
- Local authority read first: `../news-image-monday-20261207-work/competition.json` (183 submissions in that snapshot).
- Entry fee **$0**; prize pool **$4**, ten paid places. First blind cutoff **2026-12-07T00:15:52Z / 07:15:52 WIB**; closes **2026-12-07T16:15:00Z / 23:15 WIB**. Three scheduled rounds: 00:15:52Z, 08:15:26Z, 16:15:00Z.
- Program harness has no network; root `main.ts` must write `/output/entry.png`.

Gate, verbatim from the competition's **The gate**:

> A sealed scorer checks that /output/entry.png is a whole PNG or JPEG, at most 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

Judge: **z-ai/glm-5.3-flash**, sharp front-page editor. Priority order:

1. A newspaper-style front page summing up world news of Monday 7 December 2026.
2. Every headline, caption and source line legible at full size without zooming.
3. Major stories across regions; short headline and 1–2 sentences of sourced fact, naming source and date. Each story dated Monday 7 December; older material only as explicitly labelled background.
4. One clear lead; grouped smaller stories; readable in one glance; even quality without filler.
5. Small supporting scenes or illustrations; visual craft serves the news.

## Date policy and research freeze

**Use the date displayed by the source**, as explicitly instructed for this assignment. An Asian article displaying **7 December 2026** qualifies even when its timestamp converts to **6 December UTC**. Record displayed date, original timestamp and UTC equivalent where available, plus the actual UTC observation time and URL. Do not claim such a report was first published on 7 December UTC.

The sponsor description says “(UTC)”; the published judge persona says every story is dated Monday 7 December. This handoff follows the user's explicit displayed-date interpretation and makes the local/UTC distinction visible. The previous Sunday research imposed a stricter UTC filter; that restriction is not carried forward.

An event's date is separate from its article's publication date. Attribute allegations; retain “Sunday” or other event timing when Monday reporting describes an earlier event. A URL date, RSS build time, search snippet or Monday modification alone is insufficient evidence of Monday publication. Older source-dated stories, if used at all, go in a **BACKGROUND** strip, maximum two.

**Research observation window:** approximately **2026-12-06T17:17Z–17:24:06Z**. **Frozen reporting cutoff: 2026-12-06T17:24:06Z / Monday 7 December 00:24:06 WIB**; every selected publication precedes it. First full article reads were followed by precise timestamp/display checks recorded below. This is an early Monday edition, not a retrospective of the full day. The round-1 deadline is a submission deadline, not evidence that future news has happened.

Recommended image note: **“Source dates: Monday locally. Frozen 6 Dec 17:24 UTC / 7 Dec 00:24 WIB.”** Source labels retain `SGT`, `AEDT`, `NZDT` or `MYT`; Sunday events are explicitly described as Sunday. Never label these seven reports “first published 7 Dec UTC”: all seven UTC publication instants fall on 6 December.

## Rank study — completed before news selection

Read `/home/hatch/workspace/makefun/riset/playbook-rank-10-20261206.md`, **B.6** and **E.3**; read the work-directory `sunday-RESEARCH.md` and the Sunday repository `README.md`.

Lessons: inspect actual artifacts; a title's feature count is not evidence. Source/date/status must be visible on the image. Technical validity comes first, then readability and hierarchy. Earlier dev leaders with 33–34 stories are not final winners, and story count alone does not establish quality. Verify the runner's output, two identical runs, and no runtime network. Review hierarchy at approximately 300 px wide and all copy at native output size.

### Sunday final top ten

Fetched with curl at approximately **2026-12-06T17:18Z**:

- [Rounds](https://make.fun/api/competitions/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/rounds): all three judged; final round field **5,236**; anonymous personal-round results remain empty.
- [Leaderboard](https://make.fun/api/competitions/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/leaderboard): `phase.key=final`, `finalized_at=2026-12-06T15:57:07.677Z`, scores visible. Top entries have `provisional=false`. Competition lifecycle still says open; these are the published finalized-phase rankings, not a claim about payout completion.
- Judge values are millionths; percentages below divide the integer by 10,000. Final rates are distinct from the earlier ~99% dev rates.

| Rank | Title | Entrant | Judge win rate |
| --- | --- | --- | --- |
| 1 | The Sunday World — 6 December 2026 | bill-xxx | 79.8819% |
| 2 | The Sunday World — 6 December 2026 front page | xslamca | 77.6679% |
| 3 | The World Dispatch: Sunday 6 December 2026 Sourced Broadsheet Front Page | steady-lark-77-1258 | 76.4013% |
| 4 | The Sunday World — Gaza lead, 6 December 2026 | zitroxhsatoshi | 76.1906% |
| 5 | Sunday 6 December 2026 — U.S. Probes F-16 Loss as Possible Friendly Fire | iffwoii | 76.0332% |
| 6 | The Sunday Wire — 6 December 2026 in one page | researchtom | 75.7683% |
| 7 | The Sunday Globe — 6 December 2026 | minhfarm969 | 71.8882% |
| 8 | The Sunday Globe | geazeafhldr1995 | 70.7098% |
| 9 | Austere Corona | yieldtuan1981 | 70.2119% |
| 10 | The Sunday Globe — 6 December 2026 | zamte1991 | 67.9209% |

### Actual top-three artifact inspection

Downloaded and visually opened all three **final-phase** artifacts on **2026-12-06 around 17:19Z**. This is direct cover inspection; rival reporting itself has not been independently fact-checked.

1. **#1, The Sunday World:** [actual final cover](https://make.fun/api/submissions/01a24bb1-6134-7199-a987-714c94feefc1/artifact.webp?phase=final&v=047a6aee09cd8b85v1). Square cream broadsheet, approximately **ten report blocks**, clear lead “CIA chief: Putin unlikely to weigh Ukraine deal until spring”, restrained navy/red palette, compact vector scenes. Masthead says news reported by **14:30 UTC**. Source lines explicitly separate **Ratcliffe Saturday / Pope Leo Sunday**, provisional Gambia count and earlier New Zealand recounts; bottom DATE CHECK explains report dates versus event dates. Two medium stories, three smaller ones and a bottom brief strip broaden coverage. Lesson: visible timing and status can support breadth without pretending all underlying events happened that day.
2. **#2, The Sunday World:** [actual final cover](https://make.fun/api/submissions/01a2478f-cf31-761a-a30e-2e35b02e6c1e/artifact.webp?phase=final&v=28bc2990a7ea5fd8v1). **Six large stories**, prominent Eisenkot government-deadline lead and an explanatory parliamentary-seat diagram, two middle cards and three lower cards. Covers Gambia, overnight trading, US weather, India and chess. Large source/date lines and ample body type. Scheduled events are expressed as schedules. Lesson: six substantial, readable stories were competitive with the broader winner.
3. **#3, The World Dispatch:** [actual final cover](https://make.fun/api/submissions/01a2486d-38f7-7145-bc17-f68145235393/artifact.webp?phase=final&v=2a18408c73fd2bfdv1). **Six illustrated dispatch cards**: dominant Hormuz tanker lead, Ukraine and Pakistan below, then crypto, US and sport/culture. Large original-looking scene panels, serif headlines, consistent ruled columns and per-card source/date. Some cards combine subjects; the inspection counts visual cards rather than independently sourced events. Lesson: supporting illustrations, visible hierarchy and coherent newspaper typography matter; a high finish does not validate every rival claim.

Local inspection copies are in the work directory as `sunday-final-rank1.webp`, `sunday-final-rank2.webp`, `sunday-final-rank3.webp`. Borrow editorial principles, not reporting or artwork. Given the required 1024×683 landscape output, target **six or seven strong reports** and avoid squeezing the square winner's ten-block density into less vertical space.

**Reference warning:** `rival-rank1.webp` in the Sunday work directory depicts **Saturday 5 December, 27 stories**. It is not Sunday's final winning cover and is not evidence for the table above.

### Monday rival-theme inventory

Counted recurring words in the **183 titles** in `competition.json` using jq; overlapping title mentions, not verified article coverage or proof of lead placement. Most titles reveal no specific topic.

| Theme / case-insensitive expression | Titles mentioning it |
| --- | ---: |
| Hormuz / tanker / Iran (`hormuz\|tanker\|iran`) | 6 |
| Eisenkot / deadline / Israel (`eisenkot\|deadline\|israel`) | 5 |
| Gaza / Hamas (`gaza\|hamas`) | 4 |
| Fed / central bank / rate cut (`fed\|central.bank\|rate.cut`) | 2 |
| Gambia / Barrow (`gambia\|barrow`) | 1 |
| Ukraine / Russia; China / Taiwan / chips; climate / major weather; sport | 0 each in these searches |

Examples exposing editorial choices: “The Monday Wire — Eisenkot midnight deadline leads Monday 7 December 2026”; “The Monday Page, 7 Dec 2026 early edition: Hormuz lead, labelled background and agenda”; “The Monday Page — Bitcoin's $40,833 weekend, Fed week opens”; one 33-story title names Barrow, Eisenkot and Asian markets. These titles are competitive context, never factual sources. Differentiate through verified new Monday reporting, broad coverage, larger readable copy and precise attribution; do not copy rival facts or manufacture novelty.

Cross-check: **14/183** titles mention any tracked theme; the other 169 reveal none of those keywords, so their actual leads are unknown. Exactly **three** titles mention Eisenkot by name and **three** explicitly pair Hormuz with “lead”. Do not infer 183 competitors' complete reporting from this small titled subset.

## News discovery and candidate verification

Initial targeted RSS checks completed around **2026-12-06T17:19Z**: Google News “7 December 2026”, BBC World, Straits Times Asia and World, Al Jazeera, ABC Australia and CNA. Feeds were parsed to short title/date/URL lists rather than copied in full.

Initial Monday-local candidates: Reuters/ST on Zelenskyy's UK visit; ABC on Schumer's retirement; CNA on Iranian women's motorcycle licences; CNA football reports. BBC and Al Jazeera's initial visible reports still had Sunday source dates. Google exact-date results mostly contained advance notices/horoscopes and did not establish Monday publication.

Targeted follow-up checked ABC's additional feed, ST Business, RNZ national/all-news/world/Pacific, Guardian Australia and The Star's world landing page. RNZ's all-news feed exposed the coalition-talks article absent from its national feed; The Star exposed Monday business coverage. The SBS feed returned stale August items and was discarded; a guessed The Star RSS path returned 404, so its actual landing page was used. No live source was accepted on RSS evidence alone.

Feed URLs used for the required first pass: [Google News exact date](https://news.google.com/rss/search?q=%227%20December%202026%22&hl=en-US&gl=US&ceid=US%3Aen), [BBC World](https://feeds.bbci.co.uk/news/world/rss.xml), [ST Asia](https://www.straitstimes.com/news/asia/rss.xml), [ST World](https://www.straitstimes.com/news/world/rss.xml), [Al Jazeera](https://www.aljazeera.com/xml/rss/all.xml), [ABC](https://www.abc.net.au/news/feed/51120/rss.xml), [CNA](https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml). Additional useful discovery: [RNZ all news](https://www.rnz.co.nz/rss/news.xml), [Guardian Australia](https://www.theguardian.com/australia-news/rss), [The Star world](https://www.thestar.com.my/news/world).

## Selected stories

**Seven reports selected.** Coverage: Europe/Ukraine diplomacy; North American politics; Iranian licensing and women's mobility; Southeast Asian banking; Australian/Asian energy transition; New Zealand government formation; European sport. This spans five regional groupings; Africa and Latin America are not represented in this verified early-edition selection. Source dates establish eligibility; no claim is made that seven stories exhaust the full day's eventual world news.

### 1. Lead — Zelenskyy in Britain for Monday talks

- **Source:** Reuters, republished by The Straits Times; [opened article](https://www.straitstimes.com/world/europe/ukraines-zelenskiy-arrives-in-britain-for-talks-with-pm-meeting-of-crimea-platform).
- **Displayed publication:** `Dec 07, 2026, 12:52 AM` (Singapore, UTC+08); updated same displayed minute.
- **Metadata:** published and modified `2026-12-07T00:52:57+08:00` = **2026-12-06T16:52:57Z**.
- **UTC seen:** body read around 17:20Z; timestamp/display rechecked **2026-12-06T17:22:17Z**.
- **Verified fact / recommended caption:** “Zelenskyy arrived in Britain on Sunday ahead of Monday talks with PM Andy Burnham. More than 70 participants are expected at Monday's Crimea Platform summit.” Reuters reports the expectation as Zelenskyy's statement; the British defence ministry confirms the Monday meeting schedule.
- **Source line:** `Reuters / Straits Times · 7 Dec 2026 (SGT)`.
- **Timing/status:** Sunday arrival; Monday meetings are scheduled, not completed. Do not invent an aid deal or claim a summit outcome. Specialist pilot-training visit occurred Sunday; additional missiles mentioned in the article were announced last month, not new today.
- **Scene:** generic London parliamentary skyline, two meeting seats and Ukrainian/UK colour accents; no purported photograph or invented military map.

### 2. United States — Schumer will not run in 2028

- **Source:** Reuters via ABC News Australia; [opened article](https://www.abc.net.au/news/2026-12-07/us-senate-chuck-schumer-announces-2028-retirement/107468156).
- **Displayed publication:** `Posted Mon 7 Dec 2026 at 1:51am` (AEDT, UTC+11).
- **Metadata:** published/modified `2026-12-06T14:51:13+00:00`, consistent with **7 Dec 01:51:13 AEDT**.
- **UTC seen:** full article read around 17:20Z; display and metadata rechecked **2026-12-06T17:22:18Z**.
- **Verified fact / recommended caption:** “Chuck Schumer says he will not seek re-election in 2028, in an interview published Sunday. Senate Democrats chose him last week to become majority leader in January.” The second sentence is context contained in this Monday-dated article, not a second current-day story.
- **Source line:** `Reuters / ABC News · 7 Dec 2026 (AEDT)`.
- **Timing/status:** future retirement/election decision; do not say he resigned today or has already left office. Preserve the Sunday interview timing.
- **Scene:** Capitol-style dome and a simple `2028` calendar; no invented polling or party-seat chart.

### 3. Iran — Women can apply for motorcycle licences

- **Source:** AFP via CNA; [opened article](https://www.channelnewsasia.com/world/iran-women-motorbike-licence-hijab-legal-6608001).
- **Displayed publication:** `07 Dec 2026 12:22AM` (Singapore, UTC+08).
- **Metadata:** published/modified `2026-12-07T00:22:33+08:00` = **2026-12-06T16:22:33Z**.
- **UTC seen:** full article read around 17:20Z; display and metadata rechecked **2026-12-06T17:22:17Z**.
- **Verified fact / recommended caption:** “Iran's police chief says women can now apply for motorbike licences. Sunday's announcement requires riders to follow hijab and safety rules.” The process opened Sunday, after an earlier February announcement.
- **Source line:** `AFP / CNA · 7 Dec 2026 (SGT)`.
- **Timing/status:** attribute to police chief Ahmad-Reza Radan. Do not call this a removal of all restrictions, a new hijab exemption or a Monday Tehran announcement.
- **Scene:** helmeted rider, head covering and test cones; illustrate licensing, not a protest or an accident.

### 4. Australia / Asian energy trade — Australia trails in electrification

- **Source:** The Guardian, Adam Morton; [opened Australian-edition article](https://www.theguardian.com/environment/2026/dec/07/australia-lags-behind-asian-trading-partners-electrification?edition=au).
- **Displayed publication in AU edition:** `Mon 7 Dec 2026 01.01 AEDT`; modified `Mon 7 Dec 2026 01.02 AEDT`.
- **Metadata:** published `2026-12-06T14:01:00.000Z`; modified `2026-12-06T14:02:38.000Z`.
- **UTC seen:** body read **2026-12-06T17:21:34Z**; explicit AU-edition date verified **2026-12-06T17:22:17Z** (`editionId=AU`).
- **Verified fact / recommended caption:** “A WWF-Australia analysis says major Asian fossil-fuel customers are electrifying faster than Australia. It warns that slower adaptation leaves Australian households and exports exposed.” Keep this as a report's findings, not an independently proved forecast.
- **Source line:** `The Guardian (AU) · 7 Dec 2026 (AEDT)`.
- **Edition transparency:** the unqualified URL initially served **US** date `Sun 6 Dec 2026 09.01 EST`. The explicit Australian edition actually displays Monday. The URL date alone is not the evidence; the retrieved AU publication line is. Use the AU link above in documentation.
- **Timing/status:** Monday-published analysis of trends since 2010, not an announcement that nine countries changed policy Monday. Avoid the report's percentage comparison because the short caption need not resolve percent-versus-percentage-point wording.
- **Scene:** house, power plug and solar panels, with a small Australia–Asia connection; no invented quantitative chart.

### 5. New Zealand — Coalition talks set to accelerate

- **Source:** RNZ; [opened article](https://www.rnz.co.nz/news/political/3055875/talks-to-form-next-government-expected-to-ramp-up-this-week).
- **Displayed publication:** `7 December 2026, 5:08am` (NZDT, UTC+13).
- **HTML time attribute / RSS:** `2026-12-07T05:08:32+13:00` = **2026-12-06T16:08:32Z**. Both visible time elements match.
- **UTC seen:** article body, displayed dates and time attributes read **2026-12-06T17:23:18Z**.
- **Verified fact / recommended caption:** “Talks to form New Zealand's next government are expected to accelerate after recounts ended. Luxon will handle finance while negotiations continue, RNZ reports.” RNZ says sources expect talks to hasten; National and ACT spokespeople say no formal negotiations occurred over the weekend, although staff stayed in contact.
- **Source line:** `RNZ · 7 Dec 2026 (NZDT)`.
- **Timing/status:** government has not been formed. Portfolio reassignment was announced Sunday; the finance role is prospective in this report. Cabinet is not meeting Monday. Do not invent a coalition agreement, a seat total or a completed Monday cabinet meeting.
- **Scene:** Beehive-style parliamentary outline and meeting table with unoccupied chairs; no invented seat arithmetic.

### 6. Malaysia — Banks face a margin squeeze

- **Source:** The Star, reporting TA Research's banking analysis; [opened article](https://www.thestar.com.my/business/business-news/2026/12/07/banks-navigate-margin-squeeze).
- **Displayed publication:** `Monday, 07 Dec 2026`.
- **Metadata:** `datePublished=2026-12-06T16:00:00.000Z`; publication meta also says `2026-12-07 00:00:00`, consistent with **7 Dec midnight MYT (UTC+08)**. The source displays no publication clock in the extracted date line, so midnight is metadata-derived.
- **UTC seen:** article body, displayed Monday date and publication metadata read **2026-12-06T17:23:19Z**.
- **Verified fact / recommended caption:** “TA Research says Malaysia's eight largest banking groups' Q3 profit fell 2.3% year-on-year to RM9.2bn. Loan growth accelerated to 6%.” The article identifies the quarter as **3Q26**, and says loan growth was 4.8% in the preceding quarter.
- **Source line:** `The Star / TA Research · 7 Dec 2026 (MYT)`.
- **Timing/status:** Monday analysis of third-quarter earnings, not results newly announced Monday. `dateModified` unusually precedes publication (`2026-12-04T21:02:12Z`, or 5 Dec 05:02 MYT); preserve that discrepancy rather than claiming a Monday update. Displayed publication date and `datePublished` agree. Use the directly read earnings facts; omit forecasts, investment recommendations and unverified policy moves.
- **Scene:** bank facade and two simple indicators labelled “Q3 profit −2.3% y/y” and “loan growth 6%”, if there is room. No speculative price chart.

### 7. Germany / Sport — Dortmund return to the top

- **Source:** Reuters via CNA; [opened article](https://www.channelnewsasia.com/sport/dortmund-go-back-top-1-0-ruhr-derby-win-over-schalke-6608036).
- **Displayed publication:** `07 Dec 2026 12:56AM` (SGT, UTC+08).
- **Metadata:** published/modified `2026-12-07T00:56:37+08:00` = **2026-12-06T16:56:37Z**.
- **UTC seen:** full body and displayed date read around 17:20Z; display and metadata rechecked **2026-12-06T17:23:19Z**.
- **Verified fact / recommended caption:** “Guirassy's goal gave Dortmund a 1–0 derby win at Schalke on Sunday. Dortmund lead Bayern by one point.” The article says Serhou Guirassy scored in the 19th minute; Dortmund have 27 points and Bayern 26 at this reporting snapshot.
- **Source line:** `Reuters / CNA · 7 Dec 2026 (SGT)`.
- **Timing/status:** Sunday match reported in Monday's Singapore edition. This is the standings snapshot in the opened report, not a season-title claim. Use one sport card only.
- **Scene:** generic goal frame, ball and `Dortmund 1–0 Schalke` score marker; avoid club logos or a fabricated match photograph.

### Publication-date cross-check

| Selected report | Source-displayed Monday publication | UTC publication instant | Precise UTC observation |
| --- | --- | --- | --- |
| Zelenskyy / UK | 7 Dec 00:52, SGT | 6 Dec 16:52:57Z | 6 Dec 17:22:17Z |
| Schumer / US | 7 Dec 01:51, AEDT | 6 Dec 14:51:13Z | 6 Dec 17:22:18Z |
| Iran licences | 7 Dec 00:22, SGT | 6 Dec 16:22:33Z | 6 Dec 17:22:17Z |
| Australia electrification | 7 Dec 01:01, AEDT, AU edition | 6 Dec 14:01:00Z | 6 Dec 17:22:17Z |
| NZ coalition | 7 Dec 05:08, NZDT | 6 Dec 16:08:32Z | 6 Dec 17:23:18Z |
| Malaysia banks | Monday 7 Dec; 00:00 MYT in metadata | 6 Dec 16:00:00Z | 6 Dec 17:23:19Z |
| Dortmund | 7 Dec 00:56, SGT | 6 Dec 16:56:37Z | 6 Dec 17:23:19Z |

All dates in this table are **2026**. Precision is to displayed minute; seconds come from source metadata, not invented display text.

## Background and exclusions

**Zero background cards in the proposed page.** Older events explicitly described within Monday reports remain identified as Sunday, last week or Q3; their separate older source articles are not added as current-day reports.

Ten distinct candidate articles were actually opened: seven selections above plus these three. Repeat requests to verify metadata or switch the Guardian edition are not counted as new candidates.

| Candidate / URL | Verification and decision |
| --- | --- |
| [RNZ: nicotine pouches](https://www.rnz.co.nz/news/health/3055874/vaping-crisis-2-point-0-fears-as-nicotine-pouches-appear-to-be-sold-illegally) | **Verified Monday reserve**, not an eighth mandatory card. Visible `7 December 2026, 5:08am`; HTML `2026-12-07T05:08:26+13:00` = **6 Dec 16:08:26Z**. Body/display seen **6 Dec 17:21:35Z**, exact time attribute rechecked **17:23:18Z**. Farah Hancock's investigation suggests nicotine pouches are being sold unlawfully from within NZ; an RNZ order arrived from an Auckland address. The business denied selling them. If substituted, caption: “RNZ reports apparent unlawful domestic sales of nicotine pouches. Its test order shipped from Auckland; the business denies selling them.” Source `RNZ · 7 Dec 2026 (NZDT)`. Do not present the investigation as a conviction or say personal imports are universally illegal. |
| [Reuters/CNA: Sunderland–Newcastle](https://www.channelnewsasia.com/sport/sunderland-maintain-dominance-newcastle-claim-vital-win-6608006) | Body opened **6 Dec 17:21:35Z**; RSS and publication metadata `2026-12-07T00:18:03+08:00` = **6 Dec 16:18:03Z**. Excluded as duplicative football coverage; no second sport card. Separate visible publication line was not retained in the short extract, so it is not counted among the eight fully displayed-date-verified selections/reserve. |
| [Guardian: Australian pollution monitoring](https://www.theguardian.com/environment/2026/dec/07/toxic-emissions-australias-pollution-monitoring-system-no-longer-fit-for-purpose) | Opened **6 Dec 17:21:35Z**; default response displays **Sun 6 Dec 2026 09.00 EST**, metadata `2026-12-06T14:00:58Z`. Excluded: no qualifying AU display was checked for this particular article, and no second Australia environment story is needed. A `/dec/07/` URL alone does not qualify it. If ever retained from this checked response, it is **BACKGROUND**, not a Monday selection. |

Hormuz tanker-fire claims, Eisenkot's deadline and Fed-week predictions appear in rival titles but are not accepted as reporting evidence. No Monday source-page verification for those topics is supplied by this handoff, so do not import them into the image from competitors' headlines.

## Full build plan — handoff to the later builder

### Editorial hierarchy and final copy budget

Use **seven** stories; the eighth verified report is a substitution reserve. Titles below are proposed original editorial copy grounded in the opened pages. Keep captions to one or two sentences and preserve attribution/timing. These shorter versions leave room for legible type:

| Position | Short headline | Proposed image caption |
| --- | --- | --- |
| Lead | **Zelenskyy in Britain for Monday talks** | Zelenskyy arrived Sunday for Monday talks with PM Andy Burnham. More than 70 participants are expected at Monday's Crimea Platform summit. |
| Upper-right 1 | **Schumer will not run in 2028** | Schumer will not seek re-election in 2028, he said in an interview published Sunday. |
| Upper-right 2 | **Iran opens licences to women** | Iran's police chief said Sunday that women may apply for motorbike licences, with hijab and safety rules. |
| Lower 1 / Economy | **Malaysia's banks feel the squeeze** | TA Research says eight major banks' Q3 profit fell 2.3% year-on-year to RM9.2bn. Loan growth reached 6%. |
| Lower 2 / Energy | **Australia trails Asian electrification** | WWF-Australia says Asian fossil-fuel customers are electrifying faster. It warns that slower adaptation leaves Australian households and exports exposed. |
| Lower 3 / Pacific | **NZ coalition talks set to accelerate** | Talks are expected to accelerate after recounts ended. Luxon will handle finance while negotiations continue, RNZ reports. |
| Lower 4 / Sport | **Dortmund return to the top** | Guirassy's goal gave Dortmund a 1–0 derby win at Schalke on Sunday. They lead Bayern by one point. |

Do not omit the source/date lines specified in each record. On narrower lower cards, use two lines: source name first, **`7 Dec 2026 · [zone]`** second. Upper-right cards use one-sentence captions and a single source/date line if it fits at the target font size. All captions can be trimmed further by removing a contextual sentence; never remove the attribution, reverse the timing or shrink the font to preserve a word count.

### Layout sketch and typography

Landscape **1920×1280 logical** → **1024×683** output. Suggested logical coordinates are a starting plan to be measured in the renderer, not a claim that text has already passed layout checks.

```text
┌─────────────────────────────────────────────────────────────┐
│ THE MONDAY BRIEF   ·   MONDAY 7 DECEMBER 2026 · EARLY EDITION │
├────────────────────────────────────┬────────────────────────┤
│ LEAD: UK / UKRAINE                 │ UNITED STATES          │
│ Zelenskyy in Britain               │ Schumer / calendar     │
│ Monday talks / summit agenda       ├────────────────────────┤
│ caption + meeting illustration     │ IRAN / MOBILITY        │
│ source + Monday publication date   │ licences / rider scene │
├──────────────┬──────────────┬───────┴──────┬─────────────────┤
│ MALAYSIA     │ AUSTRALIA /  │ NEW ZEALAND  │ GERMANY / SPORT │
│ banks / Q3   │ ASIA ENERGY  │ coalition    │ Dortmund 1–0    │
│ source/date  │ source/date  │ source/date  │ source/date     │
├──────────────┴──────────────┴──────────────┴─────────────────┤
│ Source dates Monday locally · Frozen 6 Dec 17:24 UTC         │
└─────────────────────────────────────────────────────────────┘
```

- Outer margins **64 logical px** (~34 output px), gutters **24 logical px** (~13 output px). Masthead occupies about y=36–186; upper stories y=214–704; lower stories y=732–1198; footer y=1222–1274.
- Lead x=64–1158 (~584 output px wide); right stack x=1182–1856 (~360 output px), with two ~233-logical-px-high panels. Four lower cards each ~430 logical px (~229 output px). Keep small scenes beside the upper-right headlines, not behind the body text.
- Lower cards need only **70–95 logical px** of scene height (~37–51 output px), leaving room for 2–3 headline lines, 4–6 caption lines and two source/date lines. Do not reuse Sunday's much taller lower-card art unchanged when moving from three lower cards to four.
- Use high-contrast warm paper, dark navy/black ink and restrained red section labels. Serif lead headline; bold sans/condensed secondary headlines; regular sans captions. Illustrations convey each article's subject rather than provide decorative texture.
- Target output body **15–16 px** (logical ~28–30), line spacing **19–21 px**; source/date **11.5–12.5 px** (logical ~22–23), generous contrast. Lead title **30–34 px** output; secondary titles **20–24 px**; category labels at least ~10–11 px. Measure actual glyph widths and line bounds. The old renderer includes some ~10–11 px source labels and ~14 px side-card captions; improve those where possible.
- Masthead must state **Monday 7 December 2026**. Date note should say source-local publication dates; retain Sunday event timing in captions. Use a second footer line if needed to show `7 Dec 00:24 WIB` and explain local dates without reducing source legibility.
- Inspect the whole image at native **1024×683**, and its hierarchy at about **300 px width**. Every source/date and every sentence must remain legible at native size.

### Renderer and deterministic runtime

- Read and adapt the supplied Sunday **Pillow/PIL** pattern: `../news-image-monday-20261207-work/render_entry.py` and `verify_entry.py` were inspected during this research. The renderer already logs text bounds, rejects text overlap/out-of-region placement, draws vector primitives and saves an optimized RGB PNG. Use **`python3`** in this environment; `python` is unavailable.
- The pattern's logical page is **1920×1280**, internally supersampled with `SCALE=2` (physical drawing buffer 3840×2560), then resized using **`Image.Resampling.LANCZOS`** to **1024×683 RGB**. Preserve that quality pattern; the required final file remains below **1,048,576 bytes**. Aim below ~800 KiB to leave margin; Sunday was 357,002 bytes, which is a precedent, not a prediction of Monday's size.
- Fonts under **`/usr/share/fonts/truetype/noto/`**: `NotoSans-Regular.ttf`, `NotoSans-Medium.ttf`, `NotoSans-Bold.ttf`, `NotoSans-CondensedBlack.ttf`, `NotoSerifDisplay-Bold.ttf`, `NotoSerifDisplay-Black.ttf`. Simple original vector illustrations only; no downloaded photos, rival art, emoji fonts or network calls at render/runtime.
- Adapt all Sunday-specific constants before running either helper: repository `ROOT`, competition slug, session ID, edition text, news-date policy, cutoff, story count, required source labels, PNG metadata and any reference-file assumptions. The supplied verifier contains old UTC-only field names and claims about an earlier initial test; replace them with truthful Monday evidence. Never carry Sunday verification results into Monday's report as new tests.
- Build PNG offline into repository `assets/entry.png`; optionally copy to `screenshots/entry.png` for the README. Root **`main.ts`** should use Node standard-library file operations to validate the bundled PNG, create the output directory, write **`/output/entry.png`** and read it back. No runtime network, clock, randomness, third-party installation or font dependency is needed if it only writes the bundled bytes.
- The [Sunday entrypoint](../news-image-sunday-20261206/main.ts) resolves assets relative to `import.meta.url`, validates signature/dimensions/IEND, writes mode `0644` and verifies bytes. **Its default is `screenshots/`; adapt the Monday default to `/output/`** to meet this assignment. An explicit local preview override may be supported. Avoid hardcoded developer paths in shipped code.

### Later build verification checklist

1. Decode the **actual `/output/entry.png`** fully; check PNG signature, chunk boundaries/CRCs, complete IEND without trailing bytes, RGB mode, exact **1024×683** size and byte length **≤1,048,576**.
2. Verify two clean Node runs write byte-identical files; run from another working directory with a read-only repository, writable `/output` and disabled network. Check output permissions `0644`, ordinary Node 22 compatibility and the runner's resource limits.
3. Adapt the existing per-region text-bound and collision checks; ensure seven source/date labels and all short captions fit their cards. Inspect the final PNG at native size; cut text or scene area if readability fails.
4. Audit the final copy against the seven records: Monday source-local dates, Sunday arrival/interview/announcement/match, scheduled Monday talks, Q3 bank analysis, attributed WWF forecast and RNZ coalition expectation. Ensure **zero** unlabelled older source stories and no future event written as completed.
5. Inspect the masthead, footer and embedded PNG metadata for stale Sunday claims, especially “published 7 Dec UTC” or an old 00:15 reporting cutoff. The news freeze here is **6 Dec 17:24:06 UTC**; round 1's **7 Dec 00:15:52 UTC** is a separate submission cutoff.

**Research handoff status:** complete. Seven primary stories plus one reserve have direct displayed-date evidence; ten candidate pages were opened; Sunday final top ten and all three actual top covers were reviewed. Only `RESEARCH.md` is delivered in the Monday repository. No renderer, entrypoint or final image was built or tested in this research task.
