# mymoviereport-web

Next.js screens for mymoviereport. Self-contained: no dependency on rules outside this repository.

@AGENTS.md

## Where things are

| What | Where |
| --- | --- |
| Design (shared with the API) | `docs/design.md` in the `mymoviereport-api` repository |
| Implementation plan | `docs/plans/` |
| API contract | `openapi/openapi.json`, a copy of the API repository's file |
| Generated API types | `src/lib/api/schema.d.ts` |

## Checks

A change is done only when all of these pass.

```
npm run lint
npm run typecheck
npm test
npm run build
```

Pages need the API: `docker compose up -d --build` for the whole site, or the API run from the `mymoviereport-api` repository with `API_URL` set.

Changed a screen the flow check walks through (signup, login, writing a post, home, `/me` with its password change and withdrawal) or the response headers: also `npm run test:e2e` against the composed site.

## Rules

- Failing test first, watch it fail, then implement. Pure functions: `node --test`.
- API-calling code: server only (`server-only`). The browser never sees the token; it lives in the `httpOnly` cookie `session`.
- API types: only from `src/lib/api/schema.d.ts`. API contract changed: copy its `openapi.json` here, run `npm run gen:api`.
- Authorization: the API's job. A server action passes the API's 401, 403 and 404 on to the screen.
- No library for charts, ratings, forms, state or fetching.
- Screen text: Korean. No sample accounts or sample posts.
- Configuration: environment variables only. No secret value in the repository.
- Comments: only what code cannot show (reason, invariant, risk).
- Original front-end repository: never look at or copy its code or assets.

## Working agreement

- Replies, documents: Korean. Code, identifiers, commit messages, Claude files (this file, `.claude/`): English.
- Claude files: noun phrases, full sentence where shortening could change the meaning; no history.
- Commit message: one line `<type>: <message>` plus `Co-Authored-By` trailer. One commit, one meaning. Table of commit groups before committing.
- Commit directly to `main`. Local commits: no further approval; pushing: approval needed.
