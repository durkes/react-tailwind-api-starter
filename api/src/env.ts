// api/src/env.ts

export type AppEnv = {
  API_BASE?: string
}

/**
 * Read config in an isomorphic way:
 * - If `runtimeEnv` is passed (e.g., Cloudflare Worker `env`), use it.
 * - Else, try Node env via globalThis without referencing `process` directly (so Workers typecheck passes).
 * - `raw` can override everything.
 */
export function readEnv(
  raw: Partial<Record<string, string>> = {},
  runtimeEnv?: Partial<Record<string, string>>
): AppEnv {
  // Avoid a direct `process` reference so Workers typecheck doesn’t require Node types.
  const nodeEnv =
    typeof globalThis !== "undefined" &&
      (globalThis as any)?.process?.env
      ? ((globalThis as any).process.env as Record<string, string>)
      : undefined

  const source = runtimeEnv ?? nodeEnv ?? {}

  return {
    API_BASE: raw.API_BASE ?? source.API_BASE,
  }
}
