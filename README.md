# Supplementary materials: A Review of AI Applications in Seismic Performance Assessment of Buildings

## Declaration

This repository contains the supplementary materials for the following article:

> Hu X, Chang-Richards A, Boston M, Ingham J. *A Review of AI Applications in Seismic Performance Assessment of Buildings*. Manuscript; full citation details will be added when the article is published.

The materials record the literature search and study selection of the systematic review, which followed the PRISMA 2020 statement (Page et al. 2021). They contain the queries run in each database, the number of records at every step, the decision on every record and the scripts used, so that each step reported in the article can be checked. Search date: 10 December 2026. Review window: January 2017 – November 2026.

Contact: Ray Hu, Department of Civil and Environmental Engineering, University of Auckland, New Zealand. Email: xhu263@aucklanduni.ac.nz

## What is in each folder

| Folder / file | Contents |
|---|---|
| `Fig1_PRISMA_flow.svg / .png / .pdf` | Figure 1 of the article: the PRISMA flow diagram |
| `00_records/` | `all_unique_records_73287.csv`: every unique record after deduplication (ID, databases, title, year, journal, DOI), its result at each step and its final status |
| `01_identification/` | `search_log.md`: search string, query and filters for each database. `search_counts.csv`: number of records after each filter in each database |
| `02_screening/` | Records removed at screening: duplicates and records dated after November 2026 (`dated_and_duplicates_removed.csv`), and conference papers and book chapters (`conference_papers_and_book_chapters_2151.csv`) |
| `03_eligibility_rule_based/` | `relevance_rules.md`: relevance criteria, term lists and title rules. `rule_based_check_71136.csv`: result of the rule-based check for each of the 71,136 records |
| `04_eligibility_manual/` | `manual_check_4540.csv`: relevance rating, SJR quartile, decision and reason for each of the 4,540 records, with the first-pass ratings, strict re-rating and SJR quartile list used |
| `05_snowballing/` | Forward and backward snowballing in OpenAlex from the 233 included articles: method (`README.md`), seeds, every snowballing record (10,904) and the 32 articles assessed in full text |
| `06_included/` | `final_included_265.csv`: the 265 included articles, each with a study ID (P001–P265) and how it was found |
| `07_checks/` | `checks.md`: checks that the numbers add up at every step |
| `scripts/` | The Node.js scripts used for each step (snowballing scripts in `scripts/snowballing/`) |

## Reference

Page MJ, McKenzie JE, Bossuyt PM, et al (2021) The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ 372:n71. https://doi.org/10.1136/bmj.n71
