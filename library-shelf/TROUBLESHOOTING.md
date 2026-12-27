# Troubleshooting Library Shelf

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](library-shelf.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Four fixed invented title/category pairs, read Set by index. Genre/unread filter combines and hides rows without clearing progress; summary count always all four. Mark read/unread toggles one. With unread-only enabled marking read hides that row. No actual books/loans or records. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
