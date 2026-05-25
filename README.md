# Study Signal ⚡

A dark, editorial-style focus tracker and accountability app built for serious students.
Built as a portfolio project for college applications (UT Austin + others).

## What it does

- **Focus timer** — Pomodoro with task tagging (AP Chem, Calculus, Essay, etc.)
- **Study Group leaderboard** — see who's studying most today (local, no server)
- **Stats** — 7-day chart, subject breakdown, streak tracker, total hours
- **Session log** — full history grouped by day
- **Settings** — customize your name, focus/break duration

## Deploy to Vercel (2 mins)

```bash
# Option A: GitHub → Vercel
# 1. Push this folder to a new GitHub repo
# 2. Go to vercel.com/new → import repo → Deploy

# Option B: CLI
npm install -g vercel
cd study-signal
npm install
vercel
```

## Run locally

```bash
npm install
npm start
# → http://localhost:3000
```

## Tech stack

- React 18 (Create React App)
- Tailwind CSS 3
- Recharts
- localStorage (no backend, no database, no auth)

## Project structure

```
src/
  components/
    FocusPanel.jsx      # Timer + task selector
    SignalPanel.jsx     # Leaderboard / study group
    StatsPanel.jsx      # Charts and stats
    LogPanel.jsx        # Session history
    SettingsPanel.jsx   # Name + timer config
    BottomNav.jsx       # Tab bar
  hooks/
    useTimer.js         # Pomodoro logic
  utils/
    storage.js          # All localStorage helpers
  App.jsx               # Root, tab routing
```

## For your college application

You can describe this as:
> "Built and deployed a full-stack focus productivity app with group accountability features,
> used by [N] students. Features a Pomodoro timer, real-time leaderboard, analytics dashboard,
> and persistent local storage — built with React and deployed on Vercel."

Get users → share with classmates → screenshot usage data for your application.
