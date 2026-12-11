# src/components and UI

Loaded only when working on UI.

- Mobile-first. Tap targets at least 44px. Sale screen reachable in 2 taps; favourites and recent products on top.
- Server Components by default. Add `"use client"` only for interactivity.
- Forms: Zod schema shared with the server action. Show errors inline, in plain English.
- Display money and "N crates + M bottles" through shared formatters in `lib/`. Never format inline.
- Wording for stock differences: "shop variance", never language that accuses a person.
- Test behaviour with Testing Library (roles and labels), no snapshots.
