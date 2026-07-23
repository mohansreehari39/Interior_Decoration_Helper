# Test

Test plans, test data, and cross-cutting test documentation that don't
belong inside a single implementation folder (unit tests will live
alongside the code they test, under `Implementation/`).

Expect content such as:

- Sample floor plans used to validate the parsing pipeline (varying
  complexity/quality), with expected outcomes
- End-to-end / integration test plans (e.g. upload → walkthrough)
- Manual QA checklists for each milestone's success criteria
- Accuracy benchmarks for the plan-parsing worker (Milestone 2+)

## Contents

- [`sample-floor-plans/`](sample-floor-plans/README.md) — real floor-plan
  images (with license/attribution) for manually testing the upload flow
  in the web app before the parsing pipeline exists.
