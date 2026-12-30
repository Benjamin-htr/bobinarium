export default {
  locales: ["en", "fr"],
  sourceLocale: "en",
  fallbackLocales: { fr: "en" },
  catalogs: [
    { path: "<rootDir>/src/locales/{locale}/library", include: ["<rootDir>/src/library"] },
    { path: "<rootDir>/src/locales/{locale}/catalogue", include: ["<rootDir>/src/catalogue.ts"] },
  ],
}
