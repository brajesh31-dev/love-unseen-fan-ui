# Troubleshooting Envelope Fold

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](envelope-fold.js) and load order. |
| Property edit unchanged | Dispatch wired native event, not just value assignment. |
| Unexpected state | Native flap height and paper width rebuild rectangle/path; paper height fixed 100 SVG model units. Text reports width×100 and flap height. Pure decorative geometry, no physical folding instructions, mail or export. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source art | Existing authorized source illustration distinct from strict package. |

Report revision, browser, width, native action and expected/observed text using benign invented records only. [Testing](TESTING.md)
