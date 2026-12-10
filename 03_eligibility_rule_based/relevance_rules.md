# Eligibility rules

The eligibility check has two parts:
1. Relevance, rated against Table 2 of the manuscript.
2. Journal ranking, SJR Q1.

Relevance was checked first. Only records that are **High on all three aspects** go on to the Q1 check.

## Table 2: relevance on three aspects

| Aspect | High | Medium | Low |
|---|---|---|---|
| AI | Primary focus on AI methods for seismic performance assessment | Benchmarking existing AI methods | No substantive AI |
| Building / structure | Buildings or structural systems directly related to seismic performance | Design, control, retrofit, components | Infrastructure (bridges, tunnels, pipelines and so on) |
| Seismic | Earthquakes and seismic loading | Site, soil, soil-structure interaction, ground motion | Multi-hazard, secondary hazards, induced seismicity |

Table 1 also excludes reviews, books, conference papers, corrections and editorials.

## Step 1: term check (rule-based machine check, title + abstract + keywords)

A record is rated **Low** on an aspect when none of that aspect's terms appears. The term lists (regular expressions) are in `../scripts/pool.js`:
- **Seismic**: earthquake, seismic, quake, ground motion, aftershock, mainshock, shake/shaking table.
- **AI**: a broad list of AI, machine-learning and data-driven method names. Records with no abstract always pass this test.
- **Building**: building, frame, RC, steel, masonry, wall, column, storey, structure, house, urban, damage, fragility, vulnerability, loss, resilience and others.

Result for the 71,136 records assessed for eligibility: 64,418 Low (43,634 no seismic term, 19,572 no AI term, 1,212 no building term). One of them was passed on to the manual check by the author's decision, so 64,417 are excluded here.


## Step 2: title rules (rule-based machine check)

These rules are in `../scripts/lowrules.js`:
- **Low seismic**: the title is about geophysics or other phenomena (seismic data processing, inversion, earthquake forecasting or detection, induced seismicity, landslides, tsunami and so on) and does not mention a building, structure, house or frame.
- **Low building**: the title is about infrastructure (bridge, pipeline, tunnel, dam, nuclear, tank, wind turbine and so on) and does not mention a building, house, frame or residential use.
- **Low AI**: the abstract names no AI or machine-learning method.

Result: 2,179 Low (1,286 seismic, 583 building, 310 AI). 4,540 records go on to the manual check.

## Step 3: manual check of title, keywords and abstract (4,540 records)

**First-pass rating.** Each record was first rated against Table 2 with an AI assistant (Claude, Anthropic), using these conventions:
- **High on all three**: seismic response, damage, fragility, loss or resilience of buildings or structures; rapid visual screening; post-earthquake image or remote-sensing assessment of building damage; exposure and typology for seismic risk; SDOF and generic structural surrogates; physics-informed networks for seismic response.
- **Medium (excluded)**: structural control, design or optimisation, retrofit, components (columns, joints, walls), non-structural components and floor spectra, ground motion, soil and soil-structure interaction, liquefaction, bridges, tunnels, nuclear plants, tanks and equipment, rocking blocks, multi-hazard, disasters that are not earthquake-specific, AI role unclear.

The first-pass rating was made on 4,637 records, including 97 later removed at screening as conference papers. The result for every record is in `../04_eligibility_manual/first_pass_rating_4637.csv`, and the IDs rated High on all three in `first_pass_high_on_all_three_ids.txt`. For records not High on all three, only that result was recorded, not the rating on each aspect.

**Journal rank.** The journal must rank Q1 in SJR consistently from 2021 to 2025. The quartiles come from the author's SJR list (`sjr_quartiles_used.csv`). Journal names were matched after removing case, punctuation, text in brackets and a leading "The", and treating "&" as "and". Two journals not on the list were set to Q1 from the author's own journal ranking check: Mechanics Based Design of Structures and Machines, and Mechanics of Advanced Materials and Structures. Journals not on the list were excluded (`journals_not_in_SJR_list.csv`).

**Strict re-rating.** The records High on all three in Q1 journals were read again against the literal "primary focus" wording of Table 2. A record was dropped when its main focus was one of the following:

| Code | Reason |
|---|---|
| S | Sensor or signal method: response reconstruction from sparse sensors, denoising, imputation, sensor placement |
| I | Image-processing method: crack segmentation, data curation, 3D reconstruction |
| N | Not a building: domes, minarets, towers, isolation devices, secondary systems |
| G | Ground motion: intensity measure selection, ground motion maps or generation (Medium seismic) |
| B | Benchmarking existing AI methods, or a dataset paper (Medium AI) |
| A | AI is not the core method (statistics, fuzzy logic, image correlation, AI unclear) |
| D | Design or optimisation (Medium building) |
| E | Seismic loading is not the primary focus |

Damage detection in buildings from recorded vibrations after an earthquake was kept, because its main focus is seismic damage assessment. Decisions and reasons are in `strict_rerating_483.csv` and `strict_rerating_drop_codes.txt`.

**Author's decisions.** The author checked the first-pass results, and the author's decision is final. For 28 records it replaces a first-pass exclusion.

**Result.** Of the 4,540 records: 3,702 excluded for relevance (3,646 not High on all three, 56 at the strict re-rating), 392 excluded for the journal (259 Q2–Q4, 133 not in the SJR list), and **446 articles assessed in full text**. The decision and reason for every record are in `../04_eligibility_manual/manual_check_4540.csv`.
