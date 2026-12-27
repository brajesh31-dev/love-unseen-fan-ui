# Use Exhibit Layout

Open [the source demo](index.html) from fresh state using only invented sample records.

1. named `1 · Empty` → `#summary` text `1/4 STATIONS`.
2. named `2 · Empty` → `#summary` text `1/4 STATIONS`.
3. select `#station` with `Books` → `#summary` text `1/4 STATIONS`.
4. named `2 · Prints` → `#summary` text `1/4 STATIONS`.
5. select `#station` with `Empty` → `#summary` text `1/4 STATIONS`.
6. named `2 · Books` → `#summary` text `0/4 STATIONS`.

Four mock slots start Empty; clicking places selected station, clears previous location of same nonempty station. Existing occupant in target overwritten, not moved elsewhere. Empty clears selected slot; no undo/reset action except reload or placing Empty. Music option is category only. No real event layout, booking or routing.

No actual reservations, contact, messages, school records or external actions. [Testing](TESTING.md)
