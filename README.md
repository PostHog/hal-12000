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

HAL posts the dated tip from [`src/tip-of-the-week.ts`](src/tip-of-the-week.ts) in #general at 09:00 London time on Mondays. Each tip includes its source. An empty Monday or a topic already scheduled in the prior 26 weeks is skipped. The dated entries retain the scheduling history used by this check.

The [Wednesday workflow](.github/workflows/tip-of-the-week-agent.yml) follows the [editorial instructions](.github/tip-of-the-week-agent.md) to recheck and fill the next four Mondays. It opens a PR for human review when the queue changes. Review the linked source alongside each change and merge before the affected Monday. A pending refresh PR pauses new drafts until it is resolved.

The refresh workflow needs the `ANTHROPIC_API_KEY` repository secret and GitHub Actions permission to create pull requests. Run it once from the Actions tab after merging to verify the setup. The initial queue can post before the first refresh.

### Configuration

To edit production environment variables on DigitalOcean, [click here](https://cloud.digitalocean.com/apps/fef6f59a-a58a-4759-bd29-c89363bd8343/settings?i=7cfa7c) (login required).
