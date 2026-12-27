# Troubleshooting Exhibit Layout

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](exhibit-layout.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Four mock slots start Empty; clicking places selected station, clears previous location of same nonempty station. Existing occupant in target overwritten, not moved elsewhere. Empty clears selected slot; no undo/reset action except reload or placing Empty. Music option is category only. No real event layout, booking or routing. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
