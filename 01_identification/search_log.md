# Search log (run on 10 December 2026)

Window: 1 January 2017 to 30 November 2026. Seven databases.

## Search string

```
(AI OR "machine learning" OR "deep learning" OR "neural network" OR ANN OR Transformer OR "graph neural network" OR "Generative adversarial networks" OR U-Net OR "diffusion model" OR "neural operator" OR autoencoder OR "state space model" OR Mamba OR LSTM OR "physics-informed" OR "attention mechanism") AND (building OR structure* OR hous*) AND (earthquake OR seismic* OR quake)
```

## Database queries and filters

The number of records after each step is in `search_counts.csv`.

- **Scopus**: `TITLE-ABS-KEY(<string>)` (no other limit), then `LANGUAGE(english)`, then the time window `PUBYEAR > 2016 AND < 2027 AND ORIG-LOAD-DATE BEF 20261201` (PUBYEAR takes years only, so records loaded into Scopus from 1 December 2026 were left out), `DOCTYPE(ar) AND SRCTYPE(j)`, `SUBJAREA(ENGI)`.
- **Web of Science Core Collection**: `TS=(<string>)`, then `LA=(English)`, `DOP=(2017-01-01/2026-11-30)`, `DT=(Article)`, `WC=("Engineering, Civil")`.
- **IEEE Xplore**: All Metadata, Year 2017–2026, Content type Journals and Early Access Articles. IEEE has no language or subject filter.
- **SpringerLink**: main search box. Filters: Article, English, 2017–2026, discipline Engineering, subdiscipline Civil engineering. The CSV export stops at 1,000 rows, so it was downloaded in five year ranges: 2017–2021 (778), 2022–2023 (514), 2024 (377), 2025 (409) and 2026 (394).
- **ScienceDirect**: at most eight Boolean connectors per query, so the AI block was split into six parts. Each part was combined with `AND (building OR structure OR house) AND (earthquake OR seismic OR quake)`, using Title, abstract or author-specified keywords, Research articles, 2017–2026 and Subject area Engineering. The parts:
  - A1: (AI OR "machine learning" OR "deep learning"), 2017–2022
  - A2: the same terms, 2023–2026
  - B: (ANN OR Transformer OR "graph neural network")
  - C: ("generative adversarial networks" OR U-Net OR "diffusion model")
  - D: ("neural operator" OR autoencoder OR "state space model")
  - E: (Mamba OR LSTM OR "attention mechanism")
  - F: ("neural network" OR "physics-informed")

  The parts were merged and duplicates removed by PII.
- **Semantic Scholar**: no Boolean search. Only the 250 most relevant results are shown, and the 73 within the window were kept.
- **Scite**: mode All, document type Article, topic Engineering, papers with editorial notices excluded (retraction, concern, correction, erratum, withdrawn), 1 Jan 2017 – 30 Nov 2026. Exported in 10 date parts, and the row counts match the Scite counts.

## Time window check (11 December 2026)

To show the time window as its own screening step, each database was searched again with all its filters except the time window. The difference from the full count is the number of records the time window removed:

| Database | All filters except the time window | All filters | Removed by the time window |
|---|---|---|---|
| Scopus | 2,999 | 2,653 | 346 |
| Web of Science | 1,447 | 1,302 | 145 |
| IEEE Xplore | 837 | 775 | 62 |
| SpringerLink | 2,976 | 2,472 | 504 |
| ScienceDirect | 1,099 | 988 | 111 (80 dated before 2017 and 31 dated 2027, unique by PII across the six parts) |
| Scite | 116,637 | 68,459 | 48,176 (on 11 December Scite gave 68,461 with all filters, 2 more than on 10 December, so the difference on that day was used) |
| Semantic Scholar | 250 | 73 | 177 (from the saved top 250 results) |
| **Total** | | **76,722** | **49,521** |

The counts with all filters, rerun on 11 December, matched the 10 December counts in every database except Scite (+2). The other database filters (journal article, English, subject area) removed 420,479 − 49,521 = 370,958 records.

## Records removed before the eligibility check

- 57 records dated December 2026 or 2027 (Web of Science 26, ScienceDirect 31). The database year filter allows 2026, so these were removed by their publication date.
- 3,378 duplicates: the same DOI, or failing that the same first 90 characters of the title. That is 2,333 among the six databases and 1,045 Scite records already found by them.

Each removed record is listed, with the record it duplicates, in `../02_screening/dated_and_duplicates_removed.csv`.

## Raw exports

The raw database exports (`search_2026-12/exports/` in the working folder, about 300 MB) are not in this folder. They hold abstracts, and the databases' terms do not allow them to be shared. Bibliographic details (title, year, journal, DOI) of every record are in `../00_records/`.
