| Scenario ID | Requirement | Code to change | Unit test name | Gherkin scenario |
|---|---|---|---|---|
| 001-US3-AS1 | 001-FR-011: hide unknown/invalid facts and confidential/adult claims; show routine claims for ages 13-17 and all claims under 13 | Replace the stub in `src/claim-visibility.js`; add unit tests in `tests/*.test.js` | `001-US3-AS1: shows routine and hides sensitive claims for a 16-year-old` | none |
| 001-US3-AS2 | 001-FR-011: hide a claim when the confidential communication fact is unknown | Replace the stub in `src/claim-visibility.js`; add unit tests in `tests/*.test.js` | `001-US3-AS2: hides a claim when confidential status is unknown` | none |
| 001-US3-AS3 | 001-FR-011: hide every claim for a dependent with a confidential communication request | Replace the stub in `src/claim-visibility.js`; add unit tests in `tests/*.test.js` | `001-US3-AS3: hides all claims for a confidential 9-year-old` | `A confidential child looks like a child with no claims` |
| 001-US3-AS4 | 001-FR-012: hidden claims must leave no trace in list claims, count, billed total, and other list fields | Add unit tests in `tests/*.test.js`; `src/claim-status.js` is already filtering first and needs no change | `001-US3-AS4: removing a sensitive adolescent claim changes no list response field` | `A sensitive adolescent claim leaves no trace in the list` |
| 001-US3-AS5 | 001-FR-012: adult claims must not affect list response fields, and the adult privacy message must remain present | Add unit tests in `tests/*.test.js`; `src/claim-status.js` is already filtering first and needs no change | `001-US3-AS5: adult lists with and without claims are identical` | `An adult dependent's privacy message reveals no claims` |
| 001-US3-AS6 | 001-FR-013: hidden lookups must match missing lookups; only authenticated subscribers may list or look up claims | Add unit tests in `tests/*.test.js`; `src/claim-status.js` is already the filter-first lookup and authorization path and needs no change | `001-US3-AS6: hidden and missing lookups return identical 404 responses` | `A hidden claim looks like a claim that does not exist` |

- No conflicts or open questions identified.

## Human review

Reviewed by: Product Owner
Decision: Approved for test-first implementation
Checked: one row per scenario ID; only src/claim-visibility.js changes; no spec or feature edits