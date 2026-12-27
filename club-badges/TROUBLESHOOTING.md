# Troubleshooting Club Badges

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](club-badges.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Native selector values map a fictional person to one badge. Assign overwrites previous badge for same key; unchanged selection does not create duplicates. Summary counts keys by Art/Books/Music; Music is category label only, no audio. Existing source HTML names excluded from new strict package; no real students, awards or profile data. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
