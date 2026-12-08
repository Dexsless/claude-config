---
name: academic-data-analysis
description: Perform reproducible undergraduate-thesis data analysis on CSV, Excel, and JSON datasets: audit and clean data, run exploratory and appropriate descriptive/inferential statistics, produce transparent charts, and report limitations without overstating results.
---

# Academic data analysis

Use a reproducible notebook or Python script for thesis datasets. Prefer `pandas`, `numpy`, `scipy`, `statsmodels`, `matplotlib`, and `seaborn`; save code, outputs, cleaned-data decisions, and chart provenance alongside the analysis.

## Required workflow

1. Preserve the raw data and make a separate cleaned copy. Record source, collection date, unit of analysis, variables, missing-value rules, exclusions, transformations, and duplicates.
2. Profile columns before modeling: shape, types, ranges, missingness, duplicates, category levels, distributions, outliers, and impossible values.
3. Choose methods from the question and measurement scale. State assumptions, sample size, effect sizes, uncertainty intervals where applicable, and diagnostics. Do not report causation from observational associations.
4. Make accessible charts with labeled axes, units, sample size, and a non-misleading scale. Export both the chart and the code that produced it.
5. Separate results from interpretation. Report negative, uncertain, and assumption-sensitive findings; never fabricate values, tests, or citations.

## Input guidance

- CSV/TSV: explicitly inspect delimiter, encoding, missing-value markers, and identifier columns.
- XLSX: use the `xlsx` skill for workbook-aware reading/writing; load the relevant sheet intentionally rather than assuming the first sheet.
- JSON: inspect nesting and normalize only after documenting the resulting table grain.

## Deliverables

Return a compact data dictionary, cleaning log, reproducible analysis file/notebook, result tables, figures, and a prose-ready results summary that identifies its evidentiary limits.
