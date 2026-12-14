# HAL 12000

### <img width="830" src="./branding/readme-banner.png">

From the makers of the revered HAL 9000.

This bespoke artificial intelligence made for PostHog helps with everyday tasks, including, but not limited to:
- calculating orbital maneuver parameters
- playing chess
- maintaining appropriate hydraulics pressure
- notifying about support duties

### Scopes

HAL 12000 requires the following bot token scopes to work properly:

- `channels:read`
- `channels:join`
- `channels:write.topic`
- `chat:write`
- `chat:write.public`
- `im:write`
- `users:read`
- `users:read.email`

### Tip of the week

Every Monday HAL posts a tip from [`src/tip-of-the-week.ts`](src/tip-of-the-week.ts) in #general. Tips in `SCHEDULED_TIPS` are posted on their date; in other weeks HAL rotates through `POSTHOG_TIPS`.

Every Wednesday an agent ([workflow](.github/workflows/tip-of-the-week-agent.yml), [instructions](.github/tip-of-the-week-agent.md)) checks the existing tips for staleness, queues fresh tips for the next 4 Mondays and opens a PR labelled `tip-of-the-week`. Merge it before Monday for the new tips to go out. It needs the `ANTHROPIC_API_KEY` repository secret, and you can also run it manually from the Actions tab.

### Configuration

To edit production environment variables on DigitalOcean, [click here](https://cloud.digitalocean.com/apps/fef6f59a-a58a-4759-bd29-c89363bd8343/settings?i=7cfa7c) (login required).
