# HTTP API

Declare routes and schemas in `apps/api/src/api.ts` and handlers in `server.ts`. The development server listens on 127.0.0.1:3000. Tests request port 0 so the OS assigns a free port.

Run `pnpm api:generate`. The script emits OpenAPI 3.1 without starting a server, then runs typed-openapi. Commit both `packages/api-client/openapi.json` and `packages/api-client/src/generated.ts` with the change. The fetch adapter in `src/client.ts` handles the current GET request. Add and test parameter and body serialization before introducing mutations.

Run `pnpm api:check` followed by `pnpm test:integration`. HTTP errors have a status code. Transport failures may occur before any response arrives.
