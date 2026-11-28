# Search landscape for headstones, monuments and grave markers (US and Canada): SEO, local SEO, AI search, paid search

Research date: 2026-11-28. Data methods used:
- **Keyword volumes and CPCs:** Serpstat Google US database (`g_us`), pulled through the treg API on 2026-11-28 (call_id 985e1e83ffa24a97bcf52a0b6b2846ac). Serpstat sells this data; it is not first-party Google Keyword Planner data. A DataForSEO (Google Ads) pull was planned, but the prepaid balance was too low, so it was not run.
- **Seasonality:** Google Trends data through the Firecrawl Trends provider (`firecrawl-trends/trends/interest_over_time` and `related_queries`), 5-year weekly series, pulled 2026-11-28. The explore URL is https://trends.firecrawl.dev/explore?q=headstone%2Cheadstones+near+me%2Cgrave+markers&geo=US&date=today+5-y
- **Organic results:** Firecrawl web search with a location bias. It returns organic results only, not a full rendered Google SERP: no ads, no local pack, no AI Overview text.
- **Local and Maps listings:** Firecrawl Maps `businesses/search`, which gives Google Maps categories, ratings and review counts, pulled 2026-11-28.

---

## 1. Keyword universe: approximate US monthly volumes and CPCs

### Takeaway
The niche is small in absolute terms. The core head terms ("headstone", "headstones", "gravestone") get about 40k US searches a month each. "headstones near me" gets about 22k, "grave marker(s)" about 18k and "headstone prices" about 12k. Long-tail product and design terms sit in the hundreds to low thousands. The CPCs Serpstat reports are mostly implausibly low ($0.2–$0.8), with a few outliers at $23–$45, so treat CPC as unreliable until checked in Google Keyword Planner.

### Cited Findings
US monthly search volume (Serpstat `region_queries_count`, Google US). The CPC column is Serpstat's `cost` field in USD. KD is Serpstat's 0–100 difficulty score. The SERP features are the ones Serpstat detected for that keyword. Source for every row: Serpstat via treg, pulled 2026-11-28 (call 985e1e83...). Confidence is medium for volumes and low for CPC.

| Keyword | US vol/mo | CPC (Serpstat) | KD | SERP features detected |
|---|---|---|---|---|
| tombstone | 368,000 | $23.34 | 81 | AI overview, knowledge graph (**inflated by Tombstone, AZ and the film; not commercial intent**) |
| headstone | 40,500 | $0.58 | 39 | local pack, AI overview, PAA |
| headstones | 40,500 | $0.58 | 0 | shopping (top), PAA |
| gravestone | 40,500 | $0.65 | 37 | AI overview, knowledge graph, PAA |
| headstones near me | 22,200 | $0.58 | 0 | local pack, PAA |
| grave marker / grave markers | 18,100 | $0.52 | 1 / 50 | local pack, AI overview, images |
| headstone prices | 12,100 | $0.23 | 3 | AI overview, images, PAA |
| flat grave markers | 9,900 | $0.53 | 15 | local pack, AI overview, images |
| granite headstones | 9,900 | $28.41 (suspect) | 28 | local pack, images |
| monuments near me | 8,100 | $0.60 | 0 | local pack (results mix in landmark monuments) |
| how much does a headstone cost | 6,600 | $0.18 | 15 | AI overview, PAA |
| headstone cleaning | 6,600 | $0.23 | 2 | local pack, PAA |
| memorial bench | 5,400 | $0.37 | 5 | images |
| pet headstone | 4,400 | $0.59 | 0 | video |
| headstone designer | 3,600 | $0.31 | 21 | — |
| monument company near me | 3,600 | $0.73 | 0 | local pack |
| upright headstone | 3,600 | $0.62 | 4 | local pack, AI overview |
| cheap headstones | 2,900 | $0.47 | 53 | local pack, AI overview |
| bronze grave markers | 1,900 | $26.90 (suspect) | 3 | local pack, images |
| headstone companies near me | 1,900 | $0.73 | 51 | local pack, AI overview |
| monument company | 1,600 | $44.99 (suspect) | 35 | local pack, PAA |
| headstone sayings | 1,600 | $0.08 | 35 | AI overview, images |
| headstone ideas | 1,600 | $0.33 | 23 | AI overview, images |
| headstone engraving | 1,600 | $0.77 | 13 | local pack |
| cremation headstone | 1,300 | $0.37 | 26 | images |
| double headstone | 1,000 | $0.42 | 22 | AI overview |
| companion headstone | 720 | $0.62 | 3 | images |
| headstone with photo | 720 | $0.57 | 33 | AI overview |
| jewish headstone | 720 | $1.27 | 8 | AI overview, local knowledge panel |
| veteran headstone | 590 | $29.01 (suspect) | 16 | images |
| laser etched headstone | 390 | $0.56 | 4 | AI overview, video |
| monuments houston | 390 | $0.36 | 31 | local pack (Serpstat tagged the language as "de", which looks like a data quirk) |
| headstones chicago | 260 | $0.45 | 22 | local pack |
| design your own headstone | 210 | $0.26 | 13 | PAA |

- One outside source lines up with the Serpstat figures: a gravestone-configurator SEO analysis lists "design your own headstone" at about 210 searches a month with a CPC of about €0.29 — [SlideShare: Gravestone Configurator SEO Analysis](https://www.slideshare.net/slideshow/gravestone-configuratorseoanalysev/237570537). It is undated, and its market is not stated clearly.
- Google Trends related queries for "headstone" (US, last 3 months), with the top queries in order: grave headstone, cemetery headstone, headstone cost, granite headstone, what is a headstone, headstone for grave, headstone near me, headstone cleaning, how much is a headstone, va headstone, flat headstone, headstone cleaner, headstone design, headstone prices, halloween headstone — [Firecrawl Trends related_queries](https://trends.firecrawl.dev/explore?q=headstone&date=today+3-m&geo=US)
- Rising queries over the same window include headstone makers near me (+650%), va headstone application (+90%), headstone sayings (+90%), headstone decorations (+900%), christmas headstone saddles (+1,850%) and rose quartz headstone (+2,500%). Rising queries also include celebrity and news terms (jack lemmon headstone, clancy children headstone) and Halloween decor terms ("halloween headstone", "rip headstone", "headstone clipart"), which are off-intent noise — [Firecrawl Trends related_queries](https://trends.firecrawl.dev/explore?q=headstone&date=today+3-m&geo=US)

### Inferences
- "headstone", "headstones" and "gravestone" all return exactly 40,500, and "grave marker" and "grave markers" both return 18,100. Those are Google Ads-style rounded buckets that merge close variants, so do not add them together as separate demand.
- Total commercial "near me" and local demand ("headstones near me" plus "monuments near me" plus "monument company near me" plus "headstone companies near me" plus the "[city] headstones" variants) is probably about 35–50k a month nationally. Spread over thousands of dealers, any single metro has only tens to a few hundred searches a month per term. The SEO opportunity lies in the local pack plus a broad long tail, not in a few big keywords.
- The CPCs are unreliable in both directions. Most are listed at $0.2–0.8, which is probably too low for a purchase that averages $1,000–$5,000. A few are listed at $23–$45 ("monument company", "granite headstones", "bronze grave markers", "veteran headstone"), and those look like outliers or contamination. Practitioner experience in adjacent funeral services puts CPCs around $2–5 (see section 7). Before quoting CPCs to clients, verify them in Google Keyword Planner with the client's own account.
- Informational "design" and "ideas" queries (sayings, ideas, with photo, laser etched, double or companion headstones) all trigger AI Overviews and image packs. They are top-of-funnel content plays, not direct lead terms.
- Off-intent traps to add as negatives or ignore: "tombstone" (the town and the film), "halloween headstone" and decor terms, "headstones" (the Canadian band), "monuments" (landmarks), "headstone cleaning" (a DIY and service intent that some dealers can monetize).

### Gaps
- **Canada:** I could not pull Canadian volumes (Serpstat `g_ca` or Keyword Planner Canada) because the prepaid data balance ran out. Canadian volumes are probably about a tenth of US volumes, scaling by population, but that figure is an estimate, not data.
- Some keywords on the requested list were not priced: "headstone sayings for mom/dad", "military headstone", "va grave marker", "catholic headstone", "headstone online", "buy headstone online", "costco headstones", "legacy headstones", "headstones direct", French-language Quebec terms ("monument funéraire", "pierre tombale") and Spanish terms ("lápidas", "monumentos").
- Keyword Planner low and high top-of-page bid ranges were not obtained.

---

## 2. Seasonality (Google Trends)

### Takeaway
US interest in "headstone" peaks sharply in May, around Memorial Day. Its lowest point is in Nov–Dec, and May runs about 1.7 times December. Canadian interest peaks later and stays flat from May to July, which fits ground-thaw and summer installation, and bottoms out in December. Content and campaigns should ramp up from February and March.

### Cited Findings
- **US, "headstone", mean weekly interest by month (5 years, 0–100 index):** Jan 49, Feb 56, Mar 58, Apr 63, **May 79**, Jun 67, Jul 60, Aug 60, Sep 56, Oct 57, Nov 48, **Dec 47** — [Firecrawl Trends, US 5-y](https://trends.firecrawl.dev/explore?q=headstone%2Cheadstones+near+me%2Cgrave+markers&geo=US&date=today+5-y)
- The single highest US weeks in 5 years were May 24–30, 2026 (100), Apr 12–18, 2026 (95), May 28–Jun 3, 2023 (94), May 29–Jun 4, 2022 (93), May 17–23, 2026 (93) and Jun 7–13, 2026 (93). Each year the peak falls in Memorial Day week or the week after — [Firecrawl Trends, US 5-y](https://trends.firecrawl.dev/explore?q=headstone%2Cheadstones+near+me%2Cgrave+markers&geo=US&date=today+5-y)
- "grave markers" (US) follows the same curve: May 11.2 against Nov–Dec 6.8. "headstones near me" also peaks in May (5.2 against a December low of 3.0) — same source.
- **Canada, "headstone", by month:** Jan 12.0, Feb 13.2, Mar 13.2, Apr 15.7, May 17.4, Jun 17.4, **Jul 17.6**, Aug 16.5, Sep 15.0, Oct 14.5, Nov 12.0, **Dec 10.2**. "monuments" in Canada carries noise from landmark and news searches (for example, a spike in the week of Feb 1–7, 2026) — [Firecrawl Trends, CA 5-y](https://trends.firecrawl.dev/explore?q=headstone%2Cmonuments&geo=CA&date=today+5-y)
- A Utah monument shop said its work is "very seasonal", mostly March to June, and that people think about headstones "in the spring, when the snow melts, and around Memorial Day" — [Utah Statesman](https://usustatesman.com/?p=120191)
- An Ohio dealer markets early spring as the time to order so the stone is set by Memorial Day — [Dodds Memorials](https://doddsmemorials.com/?p=13419)
- Lead-time risk: a Kentucky family's veteran headstone was not delivered for more than 18 months and missed two Memorial Days — [Local12](https://local12.com/news/local/maysville-northern-kentucky-grave-graves-headstone-j-s-monument-deposit-cost-price-deposits-memorial-day-veteran-vet-military-armed-service-gravesite-cincinnati-ohio)
- Demand surged in 2021 during the pandemic: one Staten Island retailer reported pre-need sales up at least 30% — [NPR](https://www.npr.org/2021/04/23/990088408/multiple-factors-spark-surge-in-sales-of-headstone)

### Inferences
- Publish and refresh price guides and "order by X for Memorial Day" content in January and February so it is indexed before the March–May ramp. Weight ad budgets toward March–June in the US and April–August in Canada. A smaller fall bump (Sep–Oct, ahead of the ground freezing) is visible in the US data.
- In Canada and northern US states, the frost and installation season is a content angle: "when can a headstone be installed in [province]", "winter orders, spring setting".

### Gaps
- I found no 2025–2026 industry sales data on seasonality. The sales-side evidence is anecdotal.

---

## 3. Who ranks: national players against local dealers (sample SERPs)

### Takeaway
For "[city] + headstones/monuments" searches, local dealers win organic rankings, with Yelp's "Top 10 Best" page usually in the top 5 and occasionally a funeral home, a cemetery, or a national e-commerce site's city page. For national head terms and price queries, online direct-to-consumer retailers win: Legacy Headstones, Signature Headstones, Markers & Headstones, Memorials.com and Amazon. Notably, some local dealers rank nationally with "2026 headstone cost" guides.

### Cited Findings
**"headstones Chicago"** (Firecrawl search, Chicago location), in rank order:
1. troost.com (Peter Troost Monument, local)
2. monumentalartworks.com (local)
3. Yelp "Top 10 Best Headstones in Chicago (2026 Guide)"
4. abcmonuments.com (local)
5. A funeral home's monuments page (morizzofuneralhome.com)
6. troostcems.com (Troost Cemeteries)
7. mauricemoorememorials.com
8. **memoryheadstones.com/service-areas/chicago**, a national or regional seller with a programmatic city page
9. godgrantedmemorial.com
10. troost.com/two-grave-monuments

Source: [Firecrawl search results](https://www.troost.com/). One entity (Troost) holds three of the top 10 URLs.

**"monuments Houston headstones"** (Houston location):
1. roamonuments.com (Gidden Rock of Ages Houston)
2. headstoneworldhouston.com
3. jlmonuments.com
4. gaitzmemorials.com
5. Yelp "Top 10 Best Headstones in Houston"
6. houstonsmonuments.com
7. houstoncountymonumentworks.com (a different "Houston": Houston County, TX)
8. headstoneandbronze.com
9. A Facebook page (City Monuments)

Source: [Firecrawl search results](https://roamonuments.com/)

**"headstones Toronto"** (Toronto location):
1. casketoutletmonument.com
2. havencasket.com: "Headstones in Toronto start at $1,800 in 2026"
3. casketoutlet.ca: "upright headstones range from $1,700 to $4,000 CAD"
4. casketdepot.ca
5. crebermonuments.ca (since 1897)
6. Facebook page of **Headstones, the band**, an intent collision
7. sandersonmonument.ca
8. catholic-cemeteries.ca (Archdiocese of Toronto cemetery monuments page)
9. monumentdirect.ca

Source: [Haven Casket](https://www.havencasket.com/headstones-upright-monuments/), [Casket Outlet](https://casketoutlet.ca/en/cms/memorial-headstone)

**"how much does a headstone cost"** (US):
1. legacyheadstones.com ("Starting at $199")
2. meetalix.com 2026 price guide ($300 flat markers to $6,000+ uprights)
3. frammonument.com 2026 guide (a local dealer)
4. signatureheadstones.com
5. hopememorials.com NJ 2026 pricing guide ($1,200–$2,500 flat; $2,500–$6,000 upright)
6. gauldenmonuments.com (national averages plus "our store prices")
7. giffordmonument.com, Oklahoma (flat $1,204–$4,679+; single upright $2,800–$7,869+)
8. headstonedeals.com price list
9. us-funerals.com
10. a YouTube Short

Sources: [Meet Alix](https://www.meetalix.com/resources/headstone-cost-complete-price-guide), [Fram Monument](https://frammonument.com/how-much-does-a-headstone-cost-a-complete-guide-to-what-affects-the-final-price-in-2026/), [Hope Memorials](https://www.hopememorials.com/how-much-do-headstones-cost-in-new-jersey-2026-pricing-guide), [Gaulden Monuments](https://www.gauldenmonuments.com/what-is-the-average-cost-of-a-headstone), [Gifford Monument](https://giffordmonument.com/blog/what-does-a-headstone-actually-cost-in-oklahoma)

**"grave markers headstones for sale online"** (US):
1. signatureheadstones.com (flat markers from $199; online designer; free shipping)
2. legacyheadstones.com
3. markersandheadstones.com
4. memorials.com ("2500+ headstones")
5. amazon.com cemetery headstones
6. romemonuments.com
7. dignitymemorial.com (SCI; uprights "start at $1,500 to $3,500")
8. remembranceheadstones.com
9. monumentsusa.com
10. theheadstoneguys.com price list

Sources: [Signature Headstones](https://signatureheadstones.com/), [Memorials.com](https://www.memorials.com/catalog/headstones), [Dignity Memorial](https://www.dignitymemorial.com/cemetery/grave-markers)

- Serpstat detects a Google Shopping block at the top for "headstones", which means e-commerce product feeds compete on the head term — [Serpstat via treg, 2026-11-28](https://serpstat.com/)

### Inferences
- **What wins locally:** an established dealer domain with a city in the title, a deep site (Troost ranks for product-type pages like "two grave monuments near me"), and price transparency (the Toronto outlets put prices in snippets). Yelp's city "Top 10" page is a fixed SERP slot, so a dealer's Yelp profile matters for both organic and AI visibility.
- **What wins nationally:** direct-to-consumer online sellers with "from $199" price anchors, product catalogs and an online designer. Local dealers can still reach national informational SERPs with dated, location-specific price guides ("How much do headstones cost in [state] (2026)"). That is the most transferable content tactic seen in these samples.
- Costco and Headstones Direct did not appear in any sampled SERP. Their organic presence on these queries looks weaker than Legacy, Signature or Memorials.com, but this is a small sample.
- City-name ambiguity matters: "Houston County" and the Canadian band "Headstones" both showed up. Page titles should pair the city with the state or province.

### Gaps
- The sampled results come from Firecrawl's index, not live rendered Google SERPs, so I could not capture ad positions, local-pack order, or the presence and content of AI Overviews on each page. A SERP API (DataForSEO or SerpApi) should be used to confirm these.
- I did not observe Angi, BBB or Nextdoor in the organic top 10 of these samples. BBB does keep "Monuments" category pages by state — [BBB](https://www.bbb.org/us/category/monuments)

---

## 4. Google Business Profile categories, review counts and local ranking factors

### Takeaway
"Monument maker" is the standard Google Business Profile primary category and nearly every ranking dealer uses it. Common secondary categories are "Granite supplier", "Engraver", "Casket service", "Cemetery", "Memorial" and "Cremation service". Review counts among top local players are low (about 30–230), so a dealer that systematically reaches 100–200+ reviews can stand out quickly.

### Cited Findings (Google Maps data through Firecrawl Maps, 2026-11-28)
- **Chicago ("headstones Chicago IL"):** all 9 results use "Monument maker".
  - God Granted Memorial: 4.9★, 65 reviews
  - Venetian Monument Co: 4.7★, 40
  - Patek & Sons: 4.9★, 39
  - Maurice Moore Memorials: 4.4★, 37
  - Kornick & Berliner: 4.5★, 33
  - ABC Monuments: 4.6★, 28
  - Gast Monuments: 2.6★, 17, temporarily closed

  Source: [Firecrawl Maps search](https://maps.firecrawl.dev/search?q=headstones+Chicago+IL). Several Troost-affiliated listings (Venetian, Patek) point to troost.com as their website, a multi-location brand pattern.
- **Houston ("monuments Houston TX"):**
  - Headstone World: 3.6★, 137 reviews
  - Headstone & Bronze LLC: 5.0★, 99
  - Cornerstone Memorials: 4.5★, 96
  - Memorials by Sterling: 4.9★, 77
  - J & L Monuments: 4.6★, 35
  - Schlitzberger/Martus Stone: 4.0★, 33
  - Lake Houston Monuments: 4.8★, 28

  Categories seen: "Monument maker", "Cemetery", "Granite supplier", "Manufacturer". Landmark POIs (San Jacinto Monument, 6,346 reviews; Pioneer Memorial Obelisk; Fallen Warriors Memorial) also appear for "monuments", and those use the categories "Monument", "Tourist attraction" and "Memorial park". One dealer, Citywide Monuments, uses "Monument" as its category, which is meant for landmarks. Source: [Firecrawl Maps search](https://maps.firecrawl.dev/search?q=monuments+Houston+TX)
- **Toronto ("headstones Toronto ON"):**
  - Toronto Casket Outlet: 4.8★, **983 reviews**; categories Monument maker, Coffin supplier, Florist, Funeral home, Memorial, Casket service
  - Stone Engraving Ontario: 244; category Engraver
  - Casket Outlet Monument: 227
  - monument Direct: 4.9★, 192
  - Brampton Monument Works: 4.9★, 118
  - Onlink Monuments: 97
  - Haven Casket & Monument: 5.0★, 65; categories Monument maker, Casket service, Cremation service, Engraver, Outlet store
  - Izenberg Goldberg Monuments (Jewish dealer on Bathurst St): 5.0★, 57
  - Creber Son & Co: 14

  Source: [Firecrawl Maps search](https://maps.firecrawl.dev/search?q=headstones+Toronto+ON)
- **Phoenix ("monument company Phoenix AZ"):** returned only one listing, American Monument (3.3★, 30 reviews, Monument maker + Manufacturer) — [Firecrawl Maps search](https://maps.firecrawl.dev/search?q=monument+company+Phoenix+AZ). This suggests the exact query "monument company" matches poorly in Maps compared with "headstones".
- Third-party directories use "Monument maker" (Z1BIZ) and "Monuments" (BBB) as category labels — [Z1BIZ](https://z1biz.com/?p=151640), [BBB Monuments](https://www.bbb.org/us/category/monuments)
- BBB lists 671 accredited businesses in its Monuments category, which is a citation and trust source — [BBB accredited Monuments](https://bbb.org/us/category/monuments/accredited)

### Inferences
- **Category stack recommendation:** primary "Monument maker". Add relevant secondaries: Engraver (on-site engraving and final dates), Granite supplier, Memorial (if available), Cremation service only if the dealer actually offers it, Casket service for casket and monument hybrids. Do **not** use "Monument" (the landmark category).
- **Hybrid casket and monument outlets** in Toronto collect far more reviews (227–983) than pure monument dealers. Selling more products to more families produces more review requests, and that seems to compound into Maps prominence.
- **Low review velocity in this niche:** a once-in-a-lifetime purchase means few reviews, so a systematic ask at delivery or installation (with a photo of the set stone) is a cheap competitive lever. Low-rated high-volume players (Headstone World at 3.6★ with 137 reviews) show that review count can outweigh rating for prominence, but they lose on conversion.
- **Local ranking factors that matter especially here:** proximity to the searcher (cemetery clusters), primary category, review count and recency, photos of finished and installed work, and service-area coverage for the cemeteries served. Multi-location yards (Memorial Galleries in Scarborough and Mississauga, Holyland in Scarborough and Concord) gain extra local-pack coverage.
- Ethnic and religious specialists cluster geographically: Jewish monument dealers along Bathurst St in Toronto and Devon Ave in Chicago, and Spanish-language branding in Houston ("Monumentos y Lapidas"). Language and faith-specific GBP descriptions and pages are a real niche.

### Gaps
- I did not retrieve Google's official full category list, so I could not confirm which other categories exist, such as "Memorial", "Headstone supplier" or "Grave marker supplier". "Memorial" was observed on one listing (Toronto Casket Outlet), so it exists.
- The order of the 3-pack in live Google results was not captured; the Maps API order is a proxy.

---

## 5. Content and programmatic SEO opportunities

### Takeaway
The best content plays are dated, location-specific price guides; cemetery-rules pages; design and epitaph libraries, which feed AI Overviews and image packs; VA, veteran, faith and culture pages; and service-area or city pages. Cemetery-specific programmatic pages are high-value because cemetery rules vary a lot and are hard to find, but each page needs unique, verified substance (dimensions, allowed types, installation rules) to avoid being treated as thin content.

### Cited Findings
- Price guides rank nationally and locally. Five of the top 10 results for "how much does a headstone cost" were 2026-dated price guides, including state-specific ones (NJ, Oklahoma) from local dealers — [Hope Memorials](https://www.hopememorials.com/how-much-do-headstones-cost-in-new-jersey-2026-pricing-guide), [Gifford Monument](https://giffordmonument.com/blog/what-does-a-headstone-actually-cost-in-oklahoma), [Gaulden Monuments](https://www.gauldenmonuments.com/what-is-the-average-cost-of-a-headstone)
- Price anchors seen in snippets:
  - Legacy and Signature: flat markers "from $199"
  - Dignity Memorial: uprights "start at $1,500 to $3,500", specialty markers $15,000+
  - Toronto outlets: uprights $1,700–$4,000 CAD, "start at $1,800 in 2026"

  Sources: [Signature Headstones](https://signatureheadstones.com/), [Dignity Memorial](https://www.dignitymemorial.com/cemetery/grave-markers), [Casket Outlet](https://casketoutlet.ca/en/cms/memorial-headstone)
- Cemetery rules vary widely and are published as municipal PDFs or pages:
  - Billings, MT allows uprights only in approved sections, with flat markers only on single graves.
  - Ben Lomond Cemetery caps a single upright at 42"×36"×48".
  - Savannah's Bonaventure limits markers to 18"×30" in some sections and bans bevel markers there.
  - Riverton, UT requires a 6" mow strip.
  - Dover, MA allows only cemetery staff to install foundations.

  Sources: [Billings](https://billingsmt.gov/3283/Monuments), [Ben Lomond](https://www.benlomondcemetery.gov/headstone-requirments), [Savannah](https://savannahga.gov/951/Memorialization), [Riverton](https://www.rivertonutah.gov/cemetery/rules.php), [Dover MA](https://www.doverma.gov/DocumentCenter/View/2557/Memorial-Permit)
- A Catholic archdiocese cemetery operator ranks on page one for "headstones Toronto" with its own monuments page, so cemeteries compete with dealers and are also potential partners — [Catholic Cemeteries Toronto](https://www.catholic-cemeteries.ca/cemeteries/monuments-markers/)
- Programmatic city pages already rank: memoryheadstones.com/service-areas/chicago placed #8 for "headstones Chicago" — [Memory Headstones](https://memoryheadstones.com/service-areas/chicago)
- Demand signals for specific content: "va headstone" and "va headstone application" (rising +90%), "headstone sayings" (1,600/mo, rising +90%), "headstone ideas" (1,600), "jewish headstone" (720), "pet headstone" (4,400), "headstone cleaning" (6,600), "memorial bench" (5,400), "cremation headstone" (1,300) — [Serpstat via treg](https://serpstat.com/); [Firecrawl Trends](https://trends.firecrawl.dev/explore?q=headstone&date=today+3-m&geo=US)
- One analysis of gravestone configurators found that "designing a headstone" demand (about 4,400 a month in that study's market) is served by low-visibility providers, which points to an opening for online designer tools — [SlideShare analysis](https://www.slideshare.net/slideshow/gravestone-configuratorseoanalysev/237570537). Serpstat US shows "headstone designer" at 3,600 a month.

### Inferences
Suggested content architecture for a dealer:
1. **Price hub:** "Headstone prices in [City/State/Province] (2026)" with real price tables by type (flat, bevel, slant, upright, companion, bronze, cremation, bench). Update the year each January.
2. **Cemetery pages:** one page per cemetery served, covering allowed marker types and sizes by section, foundation and setting fees, permit process, installation lead times and photos of installed work there. Only build pages where the dealer can verify the rules. Templated pages with just the name swapped risk being treated as thin content or scaled-content abuse.
3. **Product type pages:** upright, flat/grass, bevel, slant, companion/double, cremation, bronze, laser-etched, photo/porcelain, benches, mausoleums, pet.
4. **Design and epitaph library:** galleries of real work, sayings by relationship (mom, dad, child, spouse) and faith, symbol meanings. These target AI Overview and image-pack queries.
5. **Faith and culture:** Jewish (unveiling timing, Hebrew lettering), Catholic, Orthodox, Chinese, Vietnamese and Korean (photo etching, characters), Hispanic, Muslim. Offer Spanish, French (Quebec and New Brunswick) and Chinese-language versions where the market supports them.
6. **Veterans:** how VA headstones and markers work, how to add a private upright alongside, emblems of belief, the VA application. This is evergreen and matches rising queries.
7. **How-to and timing:** when to place a headstone after burial, how long orders take, Memorial Day deadlines, winter installation, headstone cleaning and care, adding a final date.

Risks: Google's scaled-content and helpful-content systems penalize near-duplicate city or cemetery pages. Fabricated cemetery rules would also hurt trust and liability. Use first-party photos and cite each cemetery's official rules document.

### Gaps
- I did not fetch the VA's official headstone eligibility page in this session; cite va.gov directly when writing content.
- I found no case study that quantifies traffic from cemetery-specific programmatic pages in this niche.

---

## 6. AI search / GEO (Google AI Overviews, ChatGPT, Perplexity)

### Takeaway
AI Overviews already appear on most informational headstone queries (prices, cost, sayings, ideas, flat/upright, with photo, Jewish). For local "best monument company near X" prompts, AI systems lean on Google Business Profile data, Yelp and the business's own website, so dealers get cited through strong GBP and Yelp profiles, clear and factual websites (prices, services, cemeteries served) and dated price guides.

### Cited Findings
- Serpstat flags an AI Overview on: headstone, gravestone, grave markers, headstone prices, how much does a headstone cost, flat grave markers, upright headstone, cheap headstones, headstone sayings, headstone ideas, double headstone, headstone with photo, jewish headstone, laser etched headstone, headstone companies near me — [Serpstat via treg, 2026-11-28](https://serpstat.com/)
- BrightLocal's analysis of AI directory sources found that Google Business Profile makes up 28.5% of citations and Yelp 8.53%, with Yelp used more in ChatGPT — [BrightLocal AI directory sources](https://www.brightlocal.com/resources/ai-directory-sources/)
- Gemini's local citations come mostly from business websites — [Search Engine Land](https://searchengineland.com/business-websites-gemini-citations-local-ai-search-study-485506); [MarTech](https://martech.org/business-websites-dominate-geminis-local-ai-citations/)
- Yext found that 86% of AI citations come from brand-managed sources (websites and listings), and that Reddit is about 2% of location-based citations — [Yext](https://www.yext.com/blog/ai-citations-86-percent-of-sources-are-brand-managed); [Yext research Jan 2026](https://www.yext.com/research/ai-citation-refresh-january-2026)
- Studies disagree on Reddit: other analyses rank it second at 13.7% for ChatGPT and Gemini, while BrightLocal's ChatGPT study found no forum citations — [BrightLocal ChatGPT sources](https://brightlocal.com/research/uncovering-chatgpt-search-sources/); [iPullRank 6.9M citations](https://ipullrank.com/local-ai-search-data)
- AI Overviews return the fewest business recommendations of the AI platforms, while ChatGPT returns more than 4 businesses per prompt on average — [BrightLocal local AI visibility study](https://www.brightlocal.com/research/local-ai-visibility-study/)

### Inferences
- **For "how much does a headstone cost":** the pages likely to be cited are the ones already ranking: dated 2026 price guides with explicit ranges by type (Legacy, Meet Alix, Fram, Gaulden, Gifford, us-funerals). A dealer gets in by publishing a structured, dated, location-specific price table with clear numbers and sources.
- **For "best monument company near X":** a complete GBP (Monument maker category, services, photos, reviews that mention cemeteries and product types), a Yelp profile (Yelp's "Top 10 Best Headstones in [City]" appears in both organic results and AI sources), BBB accreditation, and a website that states services, prices, cemeteries served and years in business in plain sentences.
- Use structured data (LocalBusiness with Product/Offer price ranges, FAQ markup) and an FAQ section that answers the People Also Ask questions word for word. These help extraction but do not guarantee citation.

### Gaps
- **I could not run live checks of Google AI Overviews, ChatGPT or Perplexity for monument queries in this session**, so I have no observed citation lists for "best monument company near [city]" or "how much does a headstone cost". Recommend a manual or tool-based prompt audit (for example, 20 prompts × 3 engines × 3 cities).
- The vendor studies cited above are cross-industry; none is specific to death care or monuments.

---

## 7. Paid search: CPCs, Local Services Ads, Facebook ads

### Takeaway
There are no reliable published CPC benchmarks for monument or headstone keywords. Serpstat's figures are inconsistent, and adjacent funeral benchmarks suggest about $2–5 a click. Google Local Services Ads (LSA) supports "Funeral home", but I found no evidence of a monument or headstone LSA category, so assume LSA is unavailable to pure monument dealers. Facebook and Meta ads in the death-care space are used mainly for pre-need lead forms aimed at people aged 55–75+.

### Cited Findings
- Serpstat CPCs for core terms are $0.18–$0.77, with outliers at $23–$45 ("monument company" $44.99, "veteran headstone" $29.01, "granite headstones" $28.41, "bronze grave markers" $26.90) — [Serpstat via treg](https://serpstat.com/). Confidence is low.
- Funeral-services Google Ads: one case reports an average CPC of $2.27, and a 2026 benchmark gives an all-industry average CPC of $5.42 — [WebTonic funeral benchmarks](https://www.webtonic.io/blog/funeral-services-google-ads-statistics)
- WordStream's 2025 all-industry average CPC is $5.26 — [WordStream](https://wordstream.com/blog/2025-google-ads-benchmarks)
- Negative keywords matter more in funeral services than in most industries (for example, excluding job searches) — [Graphed](https://www.graphed.com/blog/google-ads-for-funeral-homes); [DataLatte](https://datalatte.pro/blog/google-ads-for-funeral-homes)
- Google lists "Funeral home" as an LSA category in the US, in a "People care" group — [Hustle Marketers](https://hustlemarketers.com/funeral-home-marketing/); [Parting Pro LSA guide](https://partingpro.com/blog/local-services-ads-for-funeral-homes)
- Facebook lead ads for death care: offer a pre-planning guide or price list; target homeowners aged 55–75 for pre-need — [4Spot Consulting](https://4spotconsulting.com/?p=4408); [Funeral Innovations](https://funeralinnovations.com/home/facebook-ads-email-nurturing). The 65+ group is the largest share of pre-need planners and surviving spouses — [WebTonic Meta funeral stats](https://www.webtonic.io/blog/funeral-services-meta-ads-statistics). A Meta-ads industry page exists for memorial service providers — [Madgicx](https://madgicx.com/labs/industries/funeral-cemetery-services/memorial-service-providers.md)
- Promotion examples:
  - Bonney Watson: 15% off pre-need cemetery property for Memorial Day
  - Memorial Planning: 25% off pre-need markers, monuments and benches in a spring window

  Sources: [Bonney Watson](https://bonneywatson.com/memorial-day-promotion/), [Memorial Planning](https://memorialplanning.com/promotion-event/decide-how-you-want-to-be-remembered-with-25-off-2)
- Tone risk: retargeting grieving people can backfire — [Built In](https://builtin.com/marketing/grief-and-marketing-eterneva); [Inman](https://inman.com/2023/05/26/your-business-shouldnt-advertise-for-memorial-day-heres-why)

### Inferences
- Because local volumes are small, Google Ads for dealers is a tight local campaign: "headstones near me", "[city] headstones/monuments", "monument company", "grave markers [city]", "headstone prices". Negatives should include tombstone (town and film), halloween, band, landmarks, jobs, clipart, drawing, Minecraft and DIY terms. Budget peaks March–June (US) and April–August (Canada).
- Expect national direct-to-consumer brands (Legacy, Signature, Memorials.com) and Shopping ads to compete on the head terms. Local dealers should lean on location, the showroom and installation.
- Facebook and Instagram work best for showing finished work, pre-need and companion-stone offers to 55+ audiences, and spring deadline reminders. Avoid exploiting grief or making delivery promises the shop cannot keep.

### Gaps
- No Keyword Planner bid ranges for these keywords.
- No confirmation from Google's official LSA category list about whether "Monument maker" is excluded, and no Canada-specific LSA check.
- No Meta Ad Library scan of monument dealers.

---

## 8. Link building and citation sources

### Takeaway
The best niche links and citations are relationship-based: funeral homes and cemeteries (vendor or approved-dealer pages), trade bodies (Monument Builders of North America, MBNA), BBB, Yelp and faith communities. Local-dealer competitors already get funeral-home and cemetery pages ranking for their keywords.

### Cited Findings
- MBNA, founded in 1906, covers retailers and fabricators, manufacturers and wholesalers. Its contact is info@monumentbuilders.org — [MBNA About](https://monumentbuilders.learnworlds.com/about); [MBNA contact](https://monumentbuilders.learnworlds.com/contact-us); [Stone World MBNA listing](https://www.stoneworld.com/directories/2169-stone-guide/listing/4207-monument-builders-of-north-america-mbna)
- BBB has a Monuments category (671 accredited businesses) with state and city pages — [BBB accredited Monuments](https://bbb.org/us/category/monuments/accredited)
- Yelp "Top 10 Best Headstones in [City]" pages rank in the top 5 for Chicago and Houston — [Yelp Chicago](https://m.yelp.com/search?find_desc=Headstones&find_loc=Chicago%2C+IL); [Yelp Houston](https://m.yelp.com/search?find_desc=Headstones&find_loc=Houston%2C+TX)
- Funeral homes and cemeteries publish monument pages that rank: Morizzo Funeral Home (Chicago), Catholic Cemeteries Toronto, Troost Cemeteries — [Morizzo](https://www.morizzofuneralhome.com/monuments-and-headstones/memorials-monuments-and-headstones); [Catholic Cemeteries](https://www.catholic-cemeteries.ca/cemeteries/monuments-markers/); [Troost Cemeteries](https://troostcems.com/memorials/granite-memorials/)
- Some cemeteries keep separate rules for markers bought from outside vendors, and some restrict installation, which means "approved dealer" relationships exist and could carry links — [Orange City](https://orcity.org/179/Marker-Rules-Regulations); [Dover MA](https://www.doverma.gov/DocumentCenter/View/2557/Memorial-Permit)

### Inferences
Prioritized link and citation targets:
1. Cemetery "approved monument dealers" or vendor lists, municipal and religious.
2. Funeral-home partner pages and resource lists.
3. MBNA member listing; state and provincial monument associations.
4. BBB, Yelp, Facebook, Apple Business Connect, Bing Places, Nextdoor, Chamber of Commerce.
5. Churches, synagogues and cultural associations: sponsorships, memorial gardens, veterans' memorials.
6. Local press: veterans' memorial projects, historic cemetery restoration and headstone-cleaning volunteer days.
7. Granite suppliers (Rock of Ages, other quarries) and retailer locators.

Find a Grave and BillionGraves rank heavily for name-plus-cemetery queries, but they are unlikely link sources for dealers; their value is as cemetery-research tools for building cemetery pages.

### Gaps
- I did not verify whether MBNA's site has a public "find a member" locator that passes links, or whether Find a Grave allows business links.
- No backlink data (Ahrefs or Semrush) was pulled for top dealers.
