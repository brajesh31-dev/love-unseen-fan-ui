# Use Meeting Slip

Open [the source demo](index.html) from fresh state using only invented sample records.

1. fill `#c` with `18:30` → `#overlap` text `0 min overlap`.
2. fill `#d` with `18:00` → `#overlap` text `Check windows`.
3. fill `#d` with `19:00` → `#overlap` text `0 min overlap`.

Four native times map to same-day mock minute windows; overlap max(0,min(end)-max(start)). Reversed or blank window yields Check windows; individual duration clamps reversed to zero or unavailable if missing. Equal endpoints valid zero, touching windows no overlap. No real scheduling, sending, calendar or notifications.

No actual reservations, contact, messages, school records or external actions. [Testing](TESTING.md)
