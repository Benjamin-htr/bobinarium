# Testing

Keep tests next to the code they exercise. Use Vitest for pure functions and `@effect/vitest` for Effect operations. Supply in-memory Layers for ports.

- Story sends messages and checks the model.
- Scene drives the view and resolves commands manually. Cover loading, failure and retry.
- Play runs commands on an in-memory host. Check the result of multiple interactions.
- The integration test starts a real HTTP server on a free port and calls it through the generated client.

Import the shared test host and Story from `effect/ui/testing`. Import HTML helpers from `effect/ui/html/testing`.

For a visual check, keep `pnpm dev` running, run `pnpm build`, then `pnpm --filter @bobinarium/web exec vite preview`. Open the printed address. Check the ticket, status and retry button. These checks require no Playwright setup.
