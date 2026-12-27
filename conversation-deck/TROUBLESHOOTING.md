# Troubleshooting Conversation Deck

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](conversation-deck.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Four fixed benign sample prompt cards and current index. Complete adds current index to Set and advances wrapping; Next advances without marking. Re-completing same prompt does not increment count. Reset clears completion and returns first. No responses recorded, no conversation sent, no audio despite prompt text. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
