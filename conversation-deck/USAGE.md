# Use Conversation Deck

Open [the source demo](index.html) from fresh state using only invented sample records.

1. click `#skip` → `#summary` text `0/4 COMPLETE`.
2. click `#done` → `#summary` text `1/4 COMPLETE`.
3. click `#skip` → `#summary` text `1/4 COMPLETE`.
4. click `#reset` → `#summary` text `0/4 COMPLETE`.

Four fixed benign sample prompt cards and current index. Complete adds current index to Set and advances wrapping; Next advances without marking. Re-completing same prompt does not increment count. Reset clears completion and returns first. No responses recorded, no conversation sent, no audio despite prompt text.

No actual reservations, contact, messages, school records or external actions. [Testing](TESTING.md)
