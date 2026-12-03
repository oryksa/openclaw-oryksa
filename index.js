// ORYKSA as a model provider for OpenClaw.
// The provider is OpenAI-compatible (chat completions). The key is the ORYKSA sync token of the account
// (ORYKSA, Integrations, OpenClaw, "Create sync token"). Every answer uses the interactions of that ORYKSA plan;
// when the plan has none left the provider answers HTTP 402 (interaction_limit_reached).
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { createProviderApiKeyAuthMethod } from "openclaw/plugin-sdk/provider-auth";

const PROVIDER = "oryksa";
const BASE_URL = "https://app.oryksa.com/v1/openclaw";
const ENV_VAR = "ORYKSA_SYNC_TOKEN";

// The same entry the ORYKSA sync script writes (contextWindow and maxTokens are what the server honours).
const MODELS = [
  {
    id: "oryksa",
    name: "ORYKSA",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 120000,
    maxTokens: 8000,
  },
];

export default definePluginEntry({
  id: PROVIDER,
  name: "ORYKSA",
  description: "ORYKSA model provider: your OpenClaw agent answers with ORYKSA, billed to your ORYKSA plan",
  register(api) {
    api.registerProvider({
      id: PROVIDER,
      label: "ORYKSA",
      envVars: [ENV_VAR],
      auth: [
        createProviderApiKeyAuthMethod({
          providerId: PROVIDER,
          methodId: "api-key",
          label: "ORYKSA sync token",
          hint: "Sync token from ORYKSA (Integrations, OpenClaw)",
          optionKey: "oryksaSyncToken",
          flagName: "--oryksa-sync-token",
          envVar: ENV_VAR,
          promptMessage: "Enter your ORYKSA sync token",
          defaultModel: PROVIDER + "/oryksa",
        }),
      ],
      catalog: {
        order: "simple",
        run: async (ctx) => {
          const apiKey = ctx.resolveProviderApiKey(PROVIDER).apiKey;
          if (!apiKey) return null;
          return {
            provider: {
              baseUrl: BASE_URL,
              apiKey,
              api: "openai-completions",
              models: MODELS,
            },
          };
        },
      },
      // The same rows without a key, so lists and pickers show the real context window before sign-in.
      staticCatalog: {
        order: "simple",
        run: async () => ({
          provider: { baseUrl: BASE_URL, api: "openai-completions", models: MODELS },
        }),
      },
    });
  },
});
