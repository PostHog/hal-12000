import { DateTime } from 'luxon'

import { app } from './app'

type Tip = {
    topic: string
    headline: string
    extraDetail: string
    source: string
}

// Keep past dates as a record of scheduled topics. Only today's entry can go to Slack.
const SCHEDULED_TIPS: Record<string, Tip> = {
    '2026-12-21': {
        topic: 'pin-insight-to-home',
        headline: 'Got an insight you open every morning? In the new PostHog UI, click `Add to home` on the insight.',
        extraDetail: 'Tomorrow-you gets one fewer tab to find.',
        source: 'https://posthog.com/blog/accidentally-launched-new-ui',
    },
    '2026-12-28': {
        topic: 'share-a-private-session-replay',
        headline: 'Sending a replay to a teammate? Open `Share` and copy the private link for people on your project.',
        extraDetail: 'The replay stays behind your project permissions.',
        source: 'https://posthog.com/docs/session-replay/sharing',
    },
    '2027-01-04': {
        topic: 'wednesday-cross-team-meeting-slot',
        headline:
            'Need to get two teams together? There’s a Wednesday slot reserved for cross-team meetings every other week.',
        extraDetail: 'Keep recurring standups and 1:1s out of that slot so it’s free when you need it.',
        source: 'https://posthog.com/handbook/getting-started/meetings#weekly-schedule',
    },
    '2027-01-11': {
        topic: 'subscribe-to-selected-dashboard-insights',
        headline:
            'When you subscribe to a dashboard, you can choose which insights show up in the Slack or email report.',
        extraDetail: 'Send the three charts people read.',
        source: 'https://posthog.com/docs/product-analytics/subscriptions#selecting-insights-for-dashboard-subscriptions',
    },
}

export async function shoutAboutTipOfTheWeek(): Promise<void> {
    const now = DateTime.now().setZone('Europe/London')
    const date = now.toISODate()
    const tip = SCHEDULED_TIPS[date]
    if (!tip) {
        console.info(`Skipping tip of the week: no tip scheduled for ${date}`)
        return
    }

    const cooldownStart = now.minus({ weeks: 26 }).toISODate()
    const repeatedTopic = Object.entries(SCHEDULED_TIPS).some(
        ([scheduledDate, previousTip]) =>
            scheduledDate >= cooldownStart && scheduledDate < date && previousTip.topic === tip.topic
    )
    if (repeatedTopic) {
        console.info(`Skipping tip of the week: ${tip.topic} already scheduled in the past 26 weeks`)
        return
    }

    const { headline, extraDetail, source } = tip
    await app.client.chat.postMessage({
        channel: 'general',
        text: `*Tip of the week*:\n*${headline}*\n_${extraDetail}_\n<${source}|Source>`,
        unfurl_links: false,
        blocks: [
            {
                type: 'section',
                text: {
                    type: 'mrkdwn',
                    text: `*Tip of the week:*\n${headline}\n_${extraDetail}_\n<${source}|Source>`,
                },
            },
            {
                type: 'context',
                elements: [
                    {
                        type: 'mrkdwn',
                        text: '<https://github.com/PostHog/hal-12000/edit/main/src/tip-of-the-week.ts|Suggest a tip or flag a correction>',
                    },
                ],
            },
        ],
    })
}
