# MVP Portfolio — GitHub Pages (GenAI & Software Engineering)

Exit condition: Static export (`out/index.html`) renders the 3 core engineering & GenAI case studies (Multi-Agent GenAI Platform, Espaço 4.0 Edge IoT, Poisson Accident Modeling), the AWS Certified AI Practitioner credential, and passes `sf verify`, `sf check`, `prettier --check`, and `eslint --max-warnings 0`.

## Acceptance Criteria

- [x] Configure Software Factory policy and architecture decisions via `sf init` (proof: unspecified:verified by sf check)
- [x] Define central Zod schema and validated portfolio dataset in `src/data/portfolio.schema.ts` and `src/data/portfolio.data.ts` (proof: test:src/data/portfolio.test.ts)
- [x] Implement static Server Components layout and interactive architecture tabs in `src/app/` and `src/components/` without `fetch` inside `useEffect` (proof: unspecified:enforced by L1.NO_FETCH_INSIDE_AN_EFFECT)
- [x] Generate static bundle in `out/` for GitHub Pages and lock generated artifacts with `sf lock` (proof: unspecified:enforced by L2.GENERATED_FILES_ARE_LOCKED)
