# Checks of the process

## Numbers add up
- 497,201 identified − 420,479 removed by database filters = 76,722 exported. The per-database numbers are in `../01_identification/search_counts.csv`.
- Of the 420,479, the time window removed 49,521 (each database: all filters except the time window, minus all filters: Scopus 346, Web of Science 145, IEEE 62, SpringerLink 504, ScienceDirect 111, Scite 48,176, Semantic Scholar 177) and the other filters 370,958.
- Screening in Figure 1: (a) 370,958 + 2,151 conference papers and book chapters = 373,109. (b) 49,521 + 57 dated December 2026 or later = 49,578. (c) 3,378 duplicates. 373,109 + 49,578 + 3,378 = 426,065.
- 76,722 − 57 dated after November 2026 − 3,378 duplicates = 73,287 unique records (`../02_screening/dated_and_duplicates_removed.csv`).
- 73,287 − 2,151 conference papers and book chapters = 71,136 assessed for eligibility (`../02_screening/conference_papers_and_book_chapters_2151.csv`).
- 71,136 − 64,417 (term check) − 2,179 (title rules) = 4,540 checked manually. One record that failed the term check was passed on to the manual check by the author's decision.
- 4,540 − 3,702 (relevance: 3,646 rating, 56 strict re-rating) − 392 (journal: 259 Q2–Q4, 133 not in the SJR list) = 446 assessed in full text.
- 446 − 213 (64 not High on all three, 149 exclusion criteria, of which 54 have no recorded reason yet) = 233 included from the databases.
- Snowballing (`../05_snowballing/`): 10,904 identified − 126 no details − 5,754 screening (2,745 time window, 1,404 not a journal article, 47 not English, 1,558 already in the database records) = 5,024 assessed for eligibility. 5,024 − 4,078 rule-based machine check (3,922 term check, 156 title rules) = 946 screened by title and abstract. 946 − 317 journal − 597 relevance = 32 assessed in full text, all 32 included.
- 233 + 32 = 265 articles in the review (`../06_included/final_included_265.csv`).

Every record's path is in the "Final status" column of `../00_records/all_unique_records_73287.csv`.

