# Troubleshooting Embossed Card

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](embossed-card.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Sixteen decorative stamp cells. Every click snapshots current array and sets selected motif or clears for Erase; repeated same motif or clearing already empty still adds undo history. Undo restores previous snapshot; no exported stamp or credential. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
