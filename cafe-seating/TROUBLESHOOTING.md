# Troubleshooting Cafe Seating

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](cafe-seating.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Three fixed fictional tables capacities 2/4/3. Reserve locally accepts integer 1 through selected capacity only when table empty; second hold rejected, not cumulative. Release zeroes selected table, even already empty. Summary held seats sum; status may remain stale after release. No actual cafe booking, payment or external communication. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
