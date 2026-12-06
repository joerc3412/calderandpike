# Ad toolkit

Static Meta ads built as HTML, checked for AI tells, and rendered to PNG at exact Meta sizes.

| Format | Size | Use |
|---|---|---|
| square | 1080 x 1080 | Feed 1:1 |
| portrait | 1080 x 1350 | Feed 4:5 |
| story | 1080 x 1920 | Stories and Reels 9:16. Keep text between 290px and 1240px from the top. |

## Setup (once)

```bash
cd ads && npm install            # fonts from Fontsource, plus Playwright
npx playwright install chromium  # skip in Claude's cloud sessions, Chromium is already there
pip install "rembg[cpu,cli]"     # background removal, downloads a ~180 MB model on first use
```

## Make an ad

1. Put the shop's own product photo in `ads/photos/<shop>/`. Use their real photos only.
2. Copy `templates/product-photo.html`, swap the photo, copy and colours to the shop's brand.
3. If the photo needs a clean background: `python3 -I ads/cutout.py <photo> <out.png>`. Check the edges by eye.
4. Check for AI tells: `sh .claude/skills/impeccable/scripts/impeccable detect <template.html>`.
5. Render: `node ads/render.mjs <template.html> ads/out/<shop> <name>`.

In Claude Code, `/impeccable critique <file>` and `/impeccable polish <file>` give a design review,
and the `frontend-design` skill steers layout and type away from generic defaults.

## Rules

- Real product photos only. No AI composites, no stock pretending to be the product.
- No made-up facts, prices, reviews or results. Use what the shop publishes.
- Nothing goes to a prospect without Joe's approval.

## Demo files

`out/demo-*` and `photos/demo/` use a made-up shop, Moorfield Apothecary, to show the pipeline.
Photo: "Rosemary Oil in a bottle and rosemary herb" by formulatehealth, CC BY 2.0, via
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rosemary_Oil_in_a_bottle_and_rosemary_herb.jpg).
Do not send the demo to prospects.
