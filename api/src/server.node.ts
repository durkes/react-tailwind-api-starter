/// <reference types="node" />

import { serve } from "@hono/node-server"

// ✅ runtime imports need .js so Node can load compiled files
import { app } from "./app.js"
import { readEnv } from "./env.js"

// ✅ type-only imports keep no extension (erased at build)
import type { Context } from "hono"
import type { AppContext } from "./app"

const port = Number(process.env.PORT) || 8787

app.use("*", async (c: Context<AppContext>, next) => {
  c.set("env", readEnv())
  await next()
})

console.log(`API (Node) listening on http://localhost:${port}`)
serve({ fetch: app.fetch, port })
