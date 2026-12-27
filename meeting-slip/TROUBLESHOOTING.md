# Troubleshooting Meeting Slip

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](meeting-slip.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Four native times map to same-day mock minute windows; overlap max(0,min(end)-max(start)). Reversed or blank window yields Check windows; individual duration clamps reversed to zero or unavailable if missing. Equal endpoints valid zero, touching windows no overlap. No real scheduling, sending, calendar or notifications. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
