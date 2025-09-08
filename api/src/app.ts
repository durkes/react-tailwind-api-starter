// api/src/app.ts
import { Hono } from "hono"
import type { AppEnv } from "./env"   // ✅ bring the type into scope

export type AppContext = {
  Variables: {
    env: AppEnv
  }
}

export const app = new Hono<AppContext>()

app.get("/api/ping", (c) => c.json({ ok: true }))



app.post("/api/chat", async (c) => {
  // Expect { message: string }
  const body = (await c.req.json().catch(() => ({}))) as { message?: string }
  const userMsg = (body?.message ?? "").toString()
  return c.json({
    reply: "message received",
    received: userMsg,
    timestamp: new Date().toISOString(),
  })
})
