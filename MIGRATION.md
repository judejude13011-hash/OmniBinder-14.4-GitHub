# OmniBinder 14.4 • Migration report and quick start

Source version 38, commit bf7ae4a37843a4e2f868fc30110c3de8bb6a000d. The original README describes an older release. Follow this guide first.

## Move your progress before switching sites

1. On the original browser and device, open https://omnibinder-84216.beneficialzebra512.chatgpt.site and use Save & Load → Download backup. Keep two private copies outside Git. Repeat for each profile. If blocked use Transfer using text.
2. Extract the entire archive. In the folder containing dist, run the following with Python 3 on Windows.

       py -m http.server 8000 --bind 127.0.0.1 --directory dist

   On macOS or Linux replace py with python3. Open http://127.0.0.1:8000/ and use this same address and port on future visits. Stop with Ctrl+C.
3. Use Save & Load → Load backup. Check the summary and confirm. Loading replaces the destination save, so back it up first. Verify cards, finishes, currencies and careers after refreshing. Repeat when changing hosts. Keep the original browser data until verified.

The source contains no personal save. Progress lives in browser localStorage under omnibinder1, isolated by origin and browser profile. The schema is executable JavaScript in game.js, saves.js and individual mode validators. snapshot and checkBackup use JSON format 1. No server, separate database, package manager, build, platform API or login is required. Sounds use browser synthesis. Fonts and runtime assets are bundled.

## Independent development

Open this extracted directory in VS Code with Codex. Keep dist tracked, including the binary assets. Run from the project root with Git installed and a new empty private repository.

    git init -b main
    git add .
    git status
    git commit -m "Import OmniBinder 14.4"
    git remote add origin https://github.com/YOUR-USERNAME/OmniBinder.git
    git push -u origin main

Replace YOUR-USERNAME first. Review staged files for personal data before committing. Use Git rather than browser uploads. Publish only dist as a static site, for example with GitHub Pages via an Actions workflow uploading dist, or serve it free locally as above. The original Sites hosting descriptor only selected dist. It and Git history, credentials and deployment metadata are excluded. No live deployment or repository was changed.

Optional checks with Node.js from dist

    node ../tests/runtime.cjs "checkBackup(snapshot());all.length"
    node ../tests/film.test.cjs
    node ../tests/eleven.test.cjs

Legacy suites may assert older content counts or retired modes. Keep IDs stable. Compare against audit/cards.json before changing a binder.

## Asset audit

- audit/cards.json maps 9,091 IDs across 55 binders to rendered paths relative to dist. 7,412 use local files and 1,679 use inline or generated art. An empty path list means the renderer produced no separate image file. It does not imply a verified portrait. The picture function in game.js dispatches to specialist renderers. Finishes and Arena prints reuse artwork with overlays.
- audit/commemoratives.json maps 423 commemorative entries to underlying card IDs. Generated SVG, canvas, CSS effects and the embedded SVG in studio.css remain in source.
- audit/assets.json lists path, bytes and SHA-256 for 6,060 images and two fonts. All raster files decoded and all SVG files parsed. No missing rendered card paths or missing literal asset paths found. No image conversions or reference changes required.
- audit/local-references.json indexes literal asset references. audit/source-links.json inventories URL strings including credits, external image sources and documentation. These are provenance references, not required downloads. No remotely hosted or temporary card image was needed. Backup blob links are temporary by design. External pages and original upstream files were not mirrored or availability-tested. Existing game fallbacks remain intact. No manual visual identity or licensing audit of every photo was performed. Preserve notices and check redistribution permissions before public release.
- These manifests are snapshots. Browser-specific behaviour, all conditional UI states and your personal save were not tested. The existing tests and planning notes are included separately from the runtime.
