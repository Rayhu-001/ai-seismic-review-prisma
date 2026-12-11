# PRISMA evidence: AI for seismic assessment of buildings (systematic review)

This folder records the literature search and selection for the review, step by step: every query, every count and the decision on every record. Search date: **10 December 2026**. Window: **January 2017 – 30 November 2026** (applied at screening).

![PRISMA flow](Fig1_PRISMA_flow.png)

## The process in numbers

| Stage | Step | Records |
|---|---|---|
| Identification | Search string in seven databases, no filters: IEEE Xplore 2,177, Semantic Scholar 250, Scopus 8,955, SpringerLink 102,259, Scite 374,858, ScienceDirect 2,669, Web of Science 6,033 | 497,201 |
| Screening | (a) Database filters: journal article, English, engineering subject area | 370,958 |
| | (a) Conference papers and book chapters not caught by the database filters | 2,151 |
| | (b) Outside January 2017 – November 2026: removed by the database time filters | 49,521 |
| | (b) Dated December 2026 or later, let through by the year filters | 57 |
| | (c) Duplicates | 3,378 |
| | **Records assessed for eligibility** | **71,136** |
| Eligibility: rule-based machine check | Low relevance (Table 2): no seismic, AI or building term in title, abstract or keywords (64,417), or caught by title rules (2,179) | 66,596 |
| | **Records screened by title and abstract** | **4,540** |
| Eligibility: manual check of title, keywords and abstract | Low or Medium relevance on at least one aspect of Table 2 | 3,702 |
| | Journal not ranked Q1 in SJR (Q2–Q4 259, not in the SJR list 133) | 392 |
| | **Articles assessed in full text** | **446** |
| Eligibility: full-text check | Outside the scope of Table 2 or the exclusion criteria | 213 |
| | **Articles included from the database search** | **233** |
| Snowballing (OpenAlex, from the 233) | Records identified: references of the 233 (backward) and works citing them (forward) | 10,904 |
| | No details in OpenAlex 126, screening 5,754, rule-based machine check 4,078 | 9,958 |
| | Manual check of title, keywords and abstract (journal 317, relevance 597) | 914 |
| | **Articles assessed in full text and included** | **32** |
| Included | **Articles included in the review** (233 + 32) | **265** |

## What is in each folder (one folder per step)

| Folder / file | What it shows |
|---|---|
| `Fig1_PRISMA_flow.svg / .png / .pdf` | Figure 1, the PRISMA flow diagram |
| `00_records/all_unique_records_73287.csv` | **Every unique record** after deduplication (ID, databases, title, year, journal, DOI), its result at each step (columns S, R1–R2, M1–M4), its "Final status" and, if included, its study ID |
| **01_identification** | |
| `search_log.md` | Search string, query and filters for each database |
| `search_counts.csv` | Records after each filter in each database, and the count with all filters except the time window (used to split screening (a) and (b)) |
| **02_screening** | |
| `dated_and_duplicates_removed.csv` | The 3,435 records removed as dated after November 2026 (57) or duplicates (3,378), with the record each duplicates |
| `conference_papers_and_book_chapters_2151.csv` | The 2,151 conference papers and book chapters, with the source name or DOI series that identifies each |
| **03_eligibility_rule_based** | |
| `relevance_rules.md` | Table 2 and the rules of the term check and title rules |
| `rule_based_check_71136.csv` | Term check and title rules for each of the 71,136 records, and whether it passed to the manual check |
| **04_eligibility_manual** | |
| `manual_check_4540.csv` | **The manual check**: for each of the 4,540 records, the relevance rating, SJR quartile, strict re-rating, eligibility assessment, decision and reason |
| `first_pass_rating_4637.csv`, `first_pass_high_on_all_three_ids.txt` | The first-pass relevance rating of titles and abstracts (also covers 97 records later removed at screening as conference papers) |
| `strict_rerating_483.csv`, `strict_rerating_drop_codes.txt` | Re-rating on the "primary focus" wording of Table 2, with reasons |
| `sjr_quartiles_used.csv`, `journals_not_in_SJR_list.csv` | The SJR quartile list used for the Q1 check, and the journals not in it |
| **05_snowballing** | |
| `README.md` | How the snowballing was done, its numbers and notes |
| `seeds_233.csv` | The 233 starting articles and what each gave |
| `snowballing_records.csv` | **Every snowballing record** (10,904) and its result at each step |
| `full_text_check_32.csv` | The 32 articles assessed in full text, all included |
| **06_included** | |
| `final_included_265.csv` | **The final list**: the 265 included articles (233 from the database search, 32 from snowballing), each with a study ID (P001–P265) and how it was found |
| **07_checks** | |
| `checks.md` | Checks that the numbers add up at every step |
| `scripts/` | The scripts used (Node.js), with the snowballing scripts in `scripts/snowballing/` |

## How to follow one record
Open `00_records/all_unique_records_73287.csv` in Excel and search by title or DOI. Columns S, R1–R2 and M1–M4 give the result at each step. "Final status" gives where the record left the process.

## Notes
- **Final ratings are the author's.** The manual check started from a first-pass rating of titles and abstracts made with an AI assistant (Claude, Anthropic) under the rules in `03_eligibility_rule_based/relevance_rules.md`. The author's decision is final. For 28 records it replaces a first-pass exclusion (shown in the "Note" column), including one record that failed the term check.
- **Reasons still to be completed.** 54 records excluded at the manual check have the reason "Reason not recorded".
- **Conference papers and book chapters** were identified from the source name, or for records without one (most Scite records) from DOI series of conference proceedings and books (for example IOP Conference Series, MATEC/E3S Web of Conferences, ISPRS Archives, Procedia, Springer book chapters). IEEE and ACM conference DOIs cannot be told apart from their journal DOIs, so they were not used.
- **Raw exports.** The database exports are not included. They hold abstracts, and the databases' terms do not allow redistribution. Titles, years, journals and DOIs of all records are included.
- **Scripts.** They were run in a working folder with the raw exports, so their file paths point there. They document the exact rules and the order of the steps.
- **Database differences.** Semantic Scholar shows only its 250 most relevant results, so those were the ones considered. ScienceDirect was searched in six parts because it allows at most eight Boolean connectors. In Scopus the identification count has no limit. The time window there combines publication years 2017–2026 with records loaded before 1 December 2026, because PUBYEAR takes years only.
