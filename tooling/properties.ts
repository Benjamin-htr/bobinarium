import { configureGlobal } from "effect/Arbitrary"

configureGlobal({ check: { seed: process.env.PROPERTY_SEED ?? "bobinarium" } })
