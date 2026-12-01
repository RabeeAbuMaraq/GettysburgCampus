# Campus for Gettysburg

Campus brings dining, events, campus news and a map into one iOS app. I founded the project, owned the roadmap, budget and release schedule, raised $7,000, and launched the app to more than 2,000 users.

**Status:** Released iOS project. This repository contains Swift source, app artwork, and dining synchronization code. The Xcode project and production configuration aren’t included here. Start with the public source and sample menu below.

## Start with a real menu

The [November 18, 2025 Servo lunch record](servo-lunch-1day.json) includes dishes such as Cheese Stuffed Rigatoni, Jasmine Rice and Cherry Crisp. It shows the meal date and raw items that the app’s dining pipeline works with.

1. [The weekly workflow](.github/workflows/dining-sync.yml) schedules a sync for Sunday at 09:00 UTC and lets me run it manually after an interruption.
2. [The sync job](dining-sync/sync_all.mjs) pulls data for Servo and Bullet Hole and prepares dining records for Supabase. The [filtering notes](dining-sync/README.md) explain how it separates daily specials from staples and how it proceeds if classification fails.
3. [The SwiftUI calendar](Views/EventsCalendarView.swift) presents event data defined in [the event model](Models/CampusEvent.swift). Events have their own update path.

The pipeline’s filtering makes a long feed easier to scan. Frequency is a useful clue, but a special that appears repeatedly can resemble a staple. The [case study](https://rabee.me/work/campus/) explains how this fits into the product and release.

## Inspect locally

Run these commands from the repository root with Node.js. They check the JavaScript syntax and print the date and menu items from the saved record. They make no API calls.

```sh
node --check dining-sync/sync_all.mjs
node --check dining-sync/ai_filter.mjs
node -e 'const {result:[menu]} = require("./servo-lunch-1day.json"); console.log(menu.strMenuForDate, menu.menuRecipes)'
```

The live sync requires configured Supabase and menu-classification credentials. Use the saved fixture for a local walkthrough. A next step for reproducibility is a fixture-based preview of the cleaned menu and an iOS build guide for a shareable project configuration.
