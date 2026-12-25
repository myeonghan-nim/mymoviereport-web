# mymoviereport-web

Next.js screens for mymoviereport. This file is self-contained: it does not depend on rules outside this repository.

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

Pages need the API: `docker compose up -d --build` brings up the whole site, or run the API from the `mymoviereport-api` repository and set `API_URL`.

After a change to a screen that the flow check walks through (signup, login, writing a post, home, `/me` with its password change and withdrawal) or to the response headers, also run `npm run test:e2e` against the composed site.

## Rules

- Write the failing test first, watch it fail, then implement. Pure functions are tested with `node --test`.
- Do not write Next.js calls from memory. Read the installed version's docs in `node_modules/next/dist/docs/` first.
- Code that calls the API runs only on the server (`server-only`). The browser never sees the token; it lives in the `httpOnly` cookie `session`.
- API types come only from `src/lib/api/schema.d.ts`. After the API contract changes copy its `openapi.json` here and run `npm run gen:api`.
- Authorization is the API's job. A server action passes the API's 401, 403 and 404 on to the screen.
- No library for charts, ratings, forms, state or fetching.
- Screen text is Korean. No sample accounts or sample posts.
- Configuration comes only from environment variables. No secret value enters the repository.
- Comment only what the code cannot show: a reason, an invariant, a risk.
- Do not look at or copy code or assets from the original front-end repository.

## Working agreement

- Replies and documents are in Korean. Code, identifiers and commit messages are in English.
- Commit messages: one line `<type>: <message>` plus the `Co-Authored-By` trailer. One commit carries one meaning. Show the commit groups as a table before committing.
- Commit directly to `main`. Local commits need no further approval; pushing does.
