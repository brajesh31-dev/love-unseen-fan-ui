# Troubleshooting Constellation Drawing

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](constellation-drawing.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Five fixed decorative points, each point button appends index to ordered history; duplicates allowed and count is number of clicks, not distinct points/edges. A polyline appears after at least two points. Undo pops last; Clear empties sequence. No astronomy, real navigation or chart export. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
