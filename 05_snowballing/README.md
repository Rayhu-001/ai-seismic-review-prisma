# Forwards-and-backwards snowballing

Done on 10 December 2026 in OpenAlex (openalex.org), starting from the 233 articles included from the database search. For each of them:
- **backward**: every work in its reference list
- **forward**: every work that cites it

The records found then went through the same steps as the database records: screening, the rule-based machine check, the manual check of title, keywords and abstract, and the full-text check.

## Numbers

| Step | Records |
|---|---|
| Articles used as starting points | 233 (230 found in OpenAlex, see `seeds_233.csv`) |
| **Records identified** (backward 7,034, forward 4,336, 466 found both ways) | **10,904** |
| No details in OpenAlex (title, year or type missing) | 126 |
| Screening: outside January 2017 – November 2026 | 2,745 |
| Screening: not a journal article (conference papers, book chapters, preprints, theses, reviews and others) | 1,404 |
| Screening: not English | 47 |
| Screening: already found by the database search | 1,558 |
| **Records assessed for eligibility** | **5,024** |
| Rule-based machine check: no seismic, AI or building term (3,922), or caught by title rules (156) | 4,078 |
| **Records screened by title and abstract** | **946** |
| Manual check: journal not ranked Q1 in SJR (Q2 72, Q3 2, not in the SJR list 243) | 317 |
| Manual check: Low or Medium relevance on at least one aspect of Table 2 | 597 |
| **Articles assessed in full text** | **32** |
| Full-text check: excluded | 0 |
| **Articles included from snowballing** | **32** |

## Files

| File | What it shows |
|---|---|
| `seeds_233.csv` | The 233 starting articles (by study ID), their OpenAlex ID, and how many references and citing works each gave |
| `snowballing_records.csv` | **Every record found** (10,904): how it was found and from which starting articles, then its result at screening, the rule-based machine check (R) and the manual check (M), and its "Status" |
| `full_text_check_32.csv` | The 32 articles assessed in full text, with the author's decision (all Y) |

## Notes
- **Three starting articles are not in OpenAlex** (P142, P166, P168, all 2026), so their references and citing works could not be collected.
- **Same rules as the database search.** The rule-based machine check uses the term lists and title rules in `../03_eligibility_rule_based/relevance_rules.md`. The journal check uses the same SJR list.
- **Many records had no abstract in OpenAlex.** Of the 946 records screened by title and abstract, 648 had a title only. The 44 that passed the first pass were given abstracts from OpenAlex (13) or Scopus (31) and re-checked with them. Twelve were then excluded: seven because the abstract does not say the structures are buildings, and five for the reasons shown in the file.
- **First-pass rating.** As with the database records, the first-pass title/abstract rating was made with an AI assistant (Claude, Anthropic). The author made the final decisions, including excluding the seven articles whose abstract does not name buildings.
- Abstracts are not included, because of the databases' terms.
