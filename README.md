# Front desk — live appointment status

You have **30 minutes**. Use any AI tool you like for the build. Please think out loud and share your screen; we care more about how you work than about finishing.

| Time | What happens |
|---|---|
| 0–5 min | Read this brief and the code, ask us questions, and tell us your plan |
| 5–18 min | Build it — AI encouraged |
| 18–30 min | AI off. Walk us through the code and make a small change by hand |

## Setup

Requires Node 20+.

```bash
npm ci
npm run dev
npm test
```

## The app

Reception staff at a salon keep this page open all day on the front desk laptop. It lists today's appointments for one location. The data comes from a mocked API in `src/api/appointments.ts`; treat it as a real backend you can't change.

## The task

Show a **live status** on each appointment card:

| When | Show |
|---|---|
| More than 10 minutes before start | `Starts in 1h 05m` |
| 10 minutes or less before start | Highlight the card, `Starting soon · 4m 07s` |
| Between start and end | `In progress · ends in 32m 10s` |
| After the end | `Finished` |
| Cancelled | No live status (it already has a badge) |

The status has to keep up on its own: no refresh. It must still be right after the laptop wakes from sleep or the tab has been in the background for an hour.

Some locations have a busy day (Oxford Street has 200 appointments).

If something isn't specified, ask us.
