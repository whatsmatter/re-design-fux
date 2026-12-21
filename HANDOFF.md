# Handoff: fu-xu-ry.com redesign (Mono Editorial)

Written 2026-12-21. Reply language for the user: Thai, terse, no filler. Name the exact check behind every claim. Label inferences as inferred.

## Site and tools
- WooCommerce + Elementor Pro 4.4.x + Woodmart 8.6.8. Streetwear and 925 silver jewelry.
- Control through Novamira MCP (`novamira-fu-xu-ry-com`): `novamira/execute-php`, `novamira/elementor-*`, `woodmart/*`, `woocommerce/*`, `novamira/list-changes`. Needs OAuth re-login with `/mcp`. Claude cannot do the login.
- Playwright is the verification tool (computed-style scan, DOM checks, screenshots at 1440px and 390px).

## Rules from the user (do not break)
- Guest checkout disabled and products with 0 VAT are intentional. Never "fix" them.
- Never put the owner's personal email in external requests or form tests.
- Keep the Mono Editorial look identical in every detail. Tokens: #111211, #3D3B38, #5C5A57, background #f2f2f0. Cards 150px wide, image 3/4.
- Standing permission: do reversible work on judgment. Ask first for irreversible actions (permanent delete).
- Always offer solution options when blocked. Check automation before asking for manual work.

## Done and verified (by Playwright on live pages unless noted)
- Alt text for all 99 products. Later translated to English (suffix like "streetwear top FUXURY").
- Tag "925 Silver" (id 503) on 12 products. Section picks tag 503.
- Homepage post 37291: New Arrivals and 925 Silver converted to native `wd_products` with a CSS/JS marquee. Both show 4 products (new = latest, silver = sorted by price descending in script `fxs05`). Apparel and Accessories use explicit product IDs.
- Newsletter: Mailchimp for WP form id 35916, English labels, required consent box.
- Lookbook section: Instagram labels removed.
- Accent colour: green removed site-wide (Woodmart `primary-color`, shop button colours, Header Builder top bar `whb_header_153799`).
- Footer: logo fixed (cms_block 818), copyright is "(c) 2026 FUXURY. All rights reserved.", all text in English.
- Layouts "Shop - Mono Editorial" 37304 and "Product - Mono Editorial" 37296 are LIVE (found by DOM check: `.elementor-37304` on /shop/, `.elementor-37296` on product pages). The `is_assigned:false` flag from `woodmart/list-layouts` was wrong. Do not trust it.
- Shop cards are 3:4 with `object-fit: cover` (user accepted that sock and cardigan sides are cropped). Chips and trust text translated to English. Related heading is "You may also like".
- Old layouts 35790 and 35795 have empty conditions (unused). "Product Patern" 35950 had condition "all" but did not render; condition was emptied.
- Mockup draft pages 37277-37289 moved to WordPress trash (restorable about 30 days). HTML backup in this scratchpad folder `mockup_export/` (md5 checked).
- All Thai text on homepage, footer, header top bar, product alts, cookie banner and Facebook login translated to English.
- The custom Facebook login code was edited (20 text strings only, no logic). The original is stored server-side. Lint passed with `php -l`.
- 925 Silver tag 503 re-checked 2026-12-21 (DB read): 12 of 12 products with "925" in the title carry it. New 925 Silver products still need tag 503 by hand to appear on the homepage. "ANATOMY EARRINGS (9K GOLD)" has no tag (inferred: gold, not silver).
- Sock alt text re-checked 2026-12-21 (DB read): ids 37017 and 36612 now say "streetwear socks FUXURY".
- Notice and secondary colours made mono 2026-12-21 via `woodmart/update-theme-setting`: `secondary-color` #3D3B38 (was #fbbc34), `success_notice_bg_color` #111211 (was #459647), `warning_notice_bg_color` #5C5A57 (was #E0B252). Live CSS on /shop/ confirmed the new values. `android_browser_bar_color` in preset 13 ("infinite-scrolling", applies to post 1451 only) set to #111211 (was rgb(131,183,53)) with `execute-php`; read back from the DB only, not checked on a live page.
- Colour check 2026-12-21 (Chrome extension): /wishlist/ at 1920px and /, /shop/, a product page, /wishlist/, /cart/ at 390px (iframe) show no green or yellow computed colours and no horizontal overflow. Mobile home viewed by eye at two scroll positions, layout fine. Top bar shows on mobile in the 390px home view (the old note said it does not). Not verified: sale/success notice at runtime.
- Promo popup (cms_block 724) is disabled (`promo_popup` false, no html block set) and has no green or yellow. Its text is still the Woodmart sample ("CONNECT TO WOODMART"): change it before enabling. WooCommerce email colours are grey/mono (base #111211); no theme email overrides. Rendered emails not viewed.
- Thai custom attribute names renamed 2026-12-21 (DB writes via `execute-php`, key collisions checked first): "ไซส์" to Size (28 products, 109 variations), "ตัวเลือก" to Option (61 products, 207 variations), "ขนาด" to Size (2 products, 7 variations), "สี" to Color (1 product, 4 variations). Live pages checked by `curl`: no Thai label left, `attribute_size` select, variations purchasable (3 pages). Add-to-cart not tested. 3 trashed variations of product 4502 still carry the old Thai key (left alone). The journal flagged 1 write per run as not restorable (cause not known).
- Product 37144 (925 key chain) description: Thai pre-order line replaced with "This item is a pre-order. First batch ships in 10-15 working days." and the outdated "First Delivery Fri. 20.2.26" line removed (2026-12-21, user approved the wording). Live page checked by `curl`: no Thai left. The update queued a Mailchimp job (what it syncs is not known).

## Rollback
- Every change was made through a change journal that keeps 30 days of history. Ask the site owner or an admin session to restore by operation if needed. Group ids are not published here.

## Open items
1. Newsletter success path never seen. Needs a real test address from the user. A test with a made-up address gave "Something went wrong" (inferred cause: Mailchimp rejects fake addresses; not verified).
2. Facebook login not tested end to end (needs real Facebook account and cookie consent).
3. Mobile: /shop/ and product page were checked by numbers only, not viewed. Rendered emails and sale/success notices at runtime not viewed.
4. Thai alts removed may reduce Thai image-search traffic (no data to confirm; check Search Console).
5. Optional: upload `mockup_export/` to Google Drive (needs user go-ahead). A Drive search for "mockup" found nothing on 2026-12-21.

## Files in this repo
- `mockups/` : 7 Mockup HTML files and meta.json (the pages are in the WordPress trash)
- `scripts/` : Playwright verification scripts
