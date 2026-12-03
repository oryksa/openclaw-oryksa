# ORYKSA for OpenClaw

Adds **ORYKSA** as a model provider to OpenClaw. Your own OpenClaw agent keeps everything it has
(workspace, memory, tools, channels) and answers with ORYKSA as its model.

- Provider id: `oryksa`
- Model: `oryksa/oryksa` (text)
- Billing: each answer uses the interactions of your ORYKSA plan. There is no separate API bill.

## Requirements

- OpenClaw 2026.3.24 or newer (built and tested on 2026.7.1-2).
- An ORYKSA account: https://oryksa.com

## Install

```bash
openclaw plugins install clawhub:@oryksa/openclaw-oryksa
```

## Set up

1. In ORYKSA open **Integrations, OpenClaw** (in the mobile apps: **Connectors, OpenClaw**) and choose
   **Create sync token**. The token is shown once.
2. Give the token to OpenClaw, either way:

   ```bash
   openclaw onboard --oryksa-sync-token <token>
   ```

   or set the environment variable `ORYKSA_SYNC_TOKEN` for the Gateway.
3. Choose the model:

   ```bash
   openclaw models set oryksa/oryksa
   ```

## What to expect

- When your ORYKSA plan has no interactions left, the provider answers HTTP 402
  (`interaction_limit_reached`) and OpenClaw shows the error. Add interactions or change the model.
- The model takes text. Images stay on the image model you already configured.
- Revoking the sync token in ORYKSA stops the provider at once (HTTP 401).
- To stop using it: `openclaw models set <your previous model>` and `openclaw plugins uninstall oryksa`.

## Privacy

The plugin sends the conversation of each turn to `https://app.oryksa.com/v1/openclaw`, as any model
provider does, authenticated with your sync token. It reads no files and installs no background service.

## Support

Maintained by ORYKSA.

- Issues: https://github.com/oryksa/openclaw-oryksa/issues
- Product and account questions: https://oryksa.com
