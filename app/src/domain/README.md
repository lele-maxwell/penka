# app/src/domain/

Pure calculations and rules: no React, no API calls. Easy to test (`tests/domain/`).

| File                | What it knows                                                                       |
| ------------------- | ----------------------------------------------------------------------------------- |
| `rates.ts`          | Success rates: ≥ 10 ÷ évalués, for boys, girls and total; colour of a rate          |
| `school-year.ts`    | 36 weeks, 3 terms, 6 séquences; school week of a date                               |
| `progress.ts`       | Lessons a class should have done by now, and its status (en avance, à jour, retard) |
| `sequence-form.ts`  | Checks of the séquence counts form ("≥ 10" cannot exceed "évalués"…)                |
| `forms.ts`          | Checks of the account, department and contact forms                                 |
| `report.ts`         | Draft of the department's CE report, written from the numbers                       |
| `teacher-report.ts` | Draft of a teacher's own report ("Mon rapport") for one séquence                    |
