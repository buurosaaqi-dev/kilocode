export function qualifyKiloSuggestion(
  provider: string,
  model: string,
  kilo: { models: Record<string, { status?: string }> } | undefined,
  suggestions: string[],
  experimental: boolean,
) {
  const id = `${provider}/${model}`
  const candidate = provider === "kilo" ? undefined : kilo?.models[id]
  if (candidate && candidate.status !== "deprecated" && (candidate.status !== "alpha" || experimental)) {
    return [`kilo/${id}`]
  }
  return suggestions.filter((item) => item !== id)
}
