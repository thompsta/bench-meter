# Development

The root is the static deployment directory. Keep index.html, manifest.json and sw.js at the root to preserve the installed PWA scope and existing storage origin.

## Responsibilities

- src/storage.js: state, persistence, migration and shared helpers.
- src/program.js: training prescriptions and variation selection.
- src/views.js: navigation, rendering and workout logging.
- src/data.js: settings, import/export and reset actions.
- src/updates.js: service worker registration and update UI.
- styles/: base and Visual appearance rules.
- assets/: local artwork and icons.

Classic scripts share a global scope to preserve existing inline event handlers. Load them in the documented index.html order. This is an incremental refactor, not a module-system migration.

## Release checklist

Run automated checks. Test onboarding, both themes, all 24 prescriptions, logging, backup/restore, and offline installation. Verify updates from the prior deployed version and preservation of local history. Update the displayed version, service worker cache name and changelog together. Ensure every runtime asset is in the precache list. Keep the hosting origin and storage keys unchanged.
