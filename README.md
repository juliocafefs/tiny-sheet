![Competition](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)
![Rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/juliocafefs/tiny-sheet/rank.svg)
![Reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/juliocafefs/tiny-sheet/reward.svg)

# Lembar Mini — a tiny spreadsheet

A complete evaluator for make.fun's tiny-spreadsheet formula subset
([tiny-spreadsheet-01-run-20261201](https://make.fun/c/tiny-spreadsheet-01-run-20261201)),
in one small TypeScript file: references and ranges, arithmetic, percent and
comparison, IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT,
LEFT, RIGHT, LEN, and DATE, YEAR, MONTH, DAY over Excel date serials — with the
subset's coercions, its error codes and #CIRC! for circular references.

`main.ts` reads every `/input/<id>/workbook.txt` (or `$MAKEFUN_INPUT_DIR`) and
writes the matching `/output/<id>/values.txt` (or `$MAKEFUN_OUTPUT_DIR`), one
line per formula cell.
