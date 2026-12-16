# Scripts

Node.js scripts, run with the `xlsx` package, in the order used:

1. `merge.js`: reads the six database exports, removes records dated after November 2026, and removes duplicates by DOI, or failing that the first 90 characters of the title.
2. `merge3.js`: adds the Scite exports and removes Scite records already found.
3. `pool.js`: term check (step 1).
4. `lowrules.js`: title rules (step 2).
5. `q1.js`, `q1b.js`: match journals of the "High on all three" records to the SJR quartile list (step 4).
6. `oa418.js`: gets missing abstracts from OpenAlex for the records passed to the full-text check.
7. `build_evidence.js`: rebuilds the tables in this folder from the exports and the decisions.

File paths point to the working folder, where the raw exports were kept. The raw exports are not shared.

## Snowballing (`snowballing/`)

1. `collect2.js`: for the 233 included articles, gets from OpenAlex the works each one cites (backward) and the works that cite it (forward), with their details. The OpenAlex API key is read from an environment variable and is not stored.
2. `screen.js`: screening (time window, journal article, English, already found by the database search) and the rule-based machine check, with the same rules as the database records.
3. `rate.js`: SJR quartile and the first-pass title/abstract rating.
4. `abs44.js`, `recheck.js`: abstracts for the records that passed (OpenAlex, then Scopus) and the re-check with abstracts.
5. `ev_snow.js`: writes the tables in `05_snowballing/`.
