# Framework Gap Analysis

## Improvement flow

```mermaid
flowchart LR
    A[Review current implementation] --> B[Identify a concrete gap]
    B --> C[Assess impact and priority]
    C --> D[Choose a focused improvement]
    D --> E[Implement and update documentation]
    E --> F[Validate with targeted checks]
    F --> G{Gap addressed?}
    G -- No --> D
    G -- Yes --> H[Record the completed state]
```

| Component          | Existing implementation                 | Identified gap                                      | Improvement                                               | Priority |
| ------------------ | --------------------------------------- | --------------------------------------------------- | --------------------------------------------------------- | -------- |
| Dependency lock    | package manifest and lock existed       | Lock file was out of sync                           | Regenerated with `npm install`; CI uses `npm ci`          | Critical |
| Environment config | Zod-validated variables                 | No beginner defaults                                | Added public-safe defaults and API token/log-level fields | High     |
| Secret handling    | `.env.example` and `.gitignore`         | API bearer support missing                          | Added optional `API_TOKEN` header                         | High     |
| Test fixtures      | UI/API fixtures with cleanup            | API auth headers only accepted static headers       | Centralized optional bearer header                        | Medium   |
| Reporting          | HTML, Allure, screenshots, video, trace | README documented Allure and HTML                   | README and execution guide synchronized                   | Medium   |
| CI quality         | TypeScript and ESLint                   | Formatting was not enforced                         | Added Prettier validation                                 | High     |
| CI smoke/API       | API tests in Chromium                   | Push pipeline did not use package smoke script      | CI uses `test:api` package command                        | Medium   |
| CI manual run      | Regression workflow dispatch            | CI workflow had no manual trigger                   | Added manual dispatch to CI                               | Medium   |
| CI environment     | Variables/secrets support               | Empty repository vars could invalidate URLs         | Added safe workflow fallbacks                             | High     |
| Instruction files  | None existed                            | AI agents lacked repository conventions             | Added `.github/copilot-instructions.md`                   | Medium   |
| Beginner guide     | Existing README, architecture docs      | README had placeholders and missing lifecycle guide | Replaced README and added complete beginner guide         | High     |
