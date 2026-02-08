# 🌍 Time Zone Overlap Finder

A minimal web app that helps remote teams find overlapping working hours.

## Features

- Add team members with name + timezone (searchable dropdown)
- Visual timeline showing each person's working hours (9am-6pm local)
- Highlights overlapping "golden hours" where all members can meet
- Shows current local time for each member
- Shareable URL with team config encoded
- Dark mode support
- Mobile responsive

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## How It Works

1. Add team members by entering their name and selecting their timezone
2. The timeline shows 24 hours (UTC) with each member's working hours highlighted
3. "Golden hours" (yellow) show when ALL team members are within working hours
4. Share the URL - team configuration is encoded in the query string

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- date-fns / date-fns-tz
- Lucide React (icons)

## License

MIT
