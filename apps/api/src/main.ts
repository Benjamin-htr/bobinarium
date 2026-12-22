import { NodeRuntime } from "@effect/platform-node"
import { Layer } from "effect"
import { server } from "./server.ts"

Layer.launch(server(3000)).pipe(NodeRuntime.runMain)
