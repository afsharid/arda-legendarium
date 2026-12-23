# Contributing to Middle-earth Legendarium (`arda.ozan.ing`)

Thank you for helping expand and refine the Middle-earth Legendarium!

## How You Can Contribute

1. **Canon & Lore Accuracy:**
   - Fix dates, genealogical links, Sindarin/Quenya diacritics, or book citations (*The Silmarillion*, *LOTR Appendices*, *Unfinished Tales*).
2. **Translations (`en`, `tr`, `zh`, `es`, `de`, `fr`, or new languages):**
   - Improve canonical Tolkien terminology in any supported language pack (`WORLD_I18N` / `UI_TEXT`), or propose a new language pack with complete UI + character + timeline coverage.
3. **Map Waypoints & Historical Events:**
   - Add new historical milestones or refine character coordinates on the `1376×768` calibrated Arda projection.
4. **UI / UX & Accessibility:**
   - Keyboard navigation, mobile touch gestures, SVG rendering performance, and screen-reader improvements.

## Local Testing Checklist Before Opening a PR

1. Serve locally via HTTP so YouTube IFrame OST and URL `?lang=` routing work identically to production:
   ```bash
   python3 -m http.server 8765
   ```
2. Verify there are zero JavaScript syntax errors:
   ```bash
   node -e '
     const fs = require("fs");
     const h = fs.readFileSync("index.html", "utf8");
     const s = "<script id=\"legendarium-bundle\">", e = "</script>\n</body>";
     new Function(h.slice(h.indexOf(s) + s.length, h.indexOf(e, h.indexOf(s))));
     console.log("Syntax OK");
   '
   ```
3. Check both **Dark** and **Parchment** themes and test switching across at least 2 languages.
4. If you added a utility class to `index.html` or `legendarium-bundle.js`, rebuild the stylesheet:
   ```bash
   npx tailwindcss@3.4.17 -i tailwind.src.css -o tailwind.css --minify
   ```
