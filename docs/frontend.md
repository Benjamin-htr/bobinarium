# Frontend

`Health.ts` defines the model, messages, command and view. Updates are pure. `main.ts` provides the HTTP client through the command Layer and mounts the component. The status region announces changes. The button stays disabled during requests.

Import component primitives from `effect/ui` and browser APIs from `effect/ui/html`. The npm package `effect` supplies both. Keep the platform and test packages aligned when upgrading Effect.

Declare static classes with `css.class` next to the component. The Vite plugin extracts them into `yumcss:css`. Keep platform-independent design values in `@bobinarium/design/tokens`. The ticket also uses CSS for responsive layout and pseudo-elements.

Verify extracted styles in the compiled app. Check UI upgrades with in-memory tests and a browser preview.
