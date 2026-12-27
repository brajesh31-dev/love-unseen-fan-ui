# Troubleshooting Invitation RSVP

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](invitation-rsvp.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Generic runtime maps chosen fictional selector key to Yes/Maybe/No. Record overwrites existing reply, summary counts only Yes; Maybe/No still stored row. No delete, export, actual invitation or attendee contact. Fixed source HTML names excluded from strict candidate; do not enter real contacts. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
