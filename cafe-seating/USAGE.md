# Use Cafe Seating

Open [the source demo](index.html) from fresh state using only invented sample records.

1. click `#book` → `#summary` text `2 SEATS HELD`.
2. click `#book` → `#status` text `Table cannot fit reservation`.
3. named `Release 0` → `#summary` text `0 SEATS HELD`.
4. select `#table` with `1` → `#summary` text `0 SEATS HELD`.
5. fill `#size` with `4` → `#summary` text `0 SEATS HELD`.
6. click `#book` → `#summary` text `4 SEATS HELD`.

Three fixed fictional tables capacities 2/4/3. Reserve locally accepts integer 1 through selected capacity only when table empty; second hold rejected, not cumulative. Release zeroes selected table, even already empty. Summary held seats sum; status may remain stale after release. No actual cafe booking, payment or external communication.

No actual reservations, contact, messages, school records or external actions. [Testing](TESTING.md)
