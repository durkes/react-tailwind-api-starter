import { app } from "./app"
import { readEnv } from "./env"

// In Workers, env bindings come from the platform
export default {
  fetch(request: Request, env: Record<string, string>, ctx: ExecutionContext) {
    // Inject env for handlers
    app.use("*", async (c, next) => {
      c.set("env", readEnv(env))
      await next()
    })
    return app.fetch(request, env, ctx)
  }
}
