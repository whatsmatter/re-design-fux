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
- Homepage SEO text translated 2026-12-21 (user approved wording). Tagline (`blogdescription`) now "Fashion and 925 silver jewelry for those who dare to be themselves"; was "แฟชั่นและเครื่องประดับเงิน 925 สำหรับคนที่กล้าเป็นตัวเอง". Jetpack SEO front page description (option `advanced_seo_front_page_description`) now "FUXURY fashion and sterling silver 925 jewelry for those who dare to express themselves. Order online every day." (the word underwear was dropped on purpose); was "FUXURY แฟชั่นเสื้อผ้า ชุดชั้นใน และเครื่องประดับเงินแท้ 925 สำหรับคนที่กล้าแสดงตัวตน สั่งออนไลน์ได้ทุกวัน". The `og:image:alt` came from the Thai tail of an image alt inside Home 37291 post_content (13 places); replaced with "925 silver jewelry FUXURY". Live `curl` check of `/`: 0 Thai characters in the head and in the body.
- Block 35829 "FUXURY Top Bar Marquee" (Woodmart cms_block) updated 2026-12-21 (user chose the policy-aligned text): all 4 marquee items now read "FREE SHIPPING ON ORDERS OF 900 THB OR MORE"; was "FREE WORLDWIDE SHIPPING ON ORDERS OVER ฿6,000  ·  ส่งฟรีทั่วโลก". Checked in the stored content only: 0 Thai characters, 0 "WORLDWIDE". The block is not shown on `/`, `/shop/` or `/cart/` (`curl`), and not in the Woodmart options or header option. Posts 35831, 35849 and 35861 reference it through `_wd_target_id`; not opened, so not seen rendered.
- Woodmart demo block 722 "Menu-category-7" (cms_block, furniture mega-menu from the theme demo, English, with "UPS SERVICE" and "FREE SHIPPING for orders above €100") moved to the WordPress trash 2026-12-21 (restorable about 30 days, not permanently deleted). It was unused: no menu or post referenced it, and none of its text appears on `/` (checked by `curl`). `/`, `/shop/` and `/cart/` return 200 after the move. The journal flagged 2 writes as not restorable (cause not known).
- International shipping 2026-12-21 (owner decision): free shipping from 900 THB and 50 THB below that apply within Thailand. Every country outside Thailand pays a flat 980 THB per order (owner: 25 USD = 980 THB; the store currency is THB, so the amount is fixed in baht and does not follow the exchange rate). Added a flat rate "International shipping" (tax none, like the Thailand flat rate) to the Rest of the World zone. Checked by code with test destinations: US and JP get 980, TH keeps free shipping from 900 and 50 below. Not tested with a real checkout. Shipping Policy 37355, Contact FAQ 36167 and the Home strip 37291 ("International shipping 980 THB per order") match; live `curl` check of `/`, `/contact-us/` and `/shipping-policy/`: new text present, old text gone, 0 Thai characters. Unverified: that SPX Express ships abroad and that Stripe accepts the cards of foreign buyers.
- Mockup pages 37277-37289 restored from the trash and set to private 2026-12-21 (owner choice). Visible only to logged-in editors and admins.
- Owner reported on 2026-12-21: the remaining manual checks (open items 1-5) are done and the legal wording is approved. Not verified by me.
- Policy pages 2026-12-21: five English pages published (Shipping 37355, Cancellation 37356, Refund 37357, Payment 36147, Privacy 37363 new). Thai "Our Policy" 35746 and "Terms and Conditions" 2698 moved to the WordPress trash (restorable about 30 days; old URLs now 404, no redirects). Menus "FUXURY Main" (parent "Policies"), "Top Bar Right" (Shipping Policy) and "Footer menu useful links" repointed. Links updated on Home 37291, Contact 36167, newsletter form 35916, footer block 35791, product tab 28948 (now English). Cookie banner links to the Privacy page. WooCommerce privacy page is 37363 and terms page is 36147.
- Facts used in the policies (owner-confirmed 2026-12-21 unless marked): free shipping from 900 THB, otherwise 50 THB (matches the shipping settings); delivery 1-3 business days; pre-order 10-15 working days; only pre-order items are non-returnable (the owner chose "A" but wrote that all other items are returnable, so there is no silver/earring exclusion); cards, Google Pay, Apple Pay and PromptPay via Stripe, Mobile Banking via Omise. Not verified on the site: Apple Pay / Google Pay setting in Stripe, "SPX Express" as carrier. Privacy retention of 5 years is an assistant choice. A lawyer should review the legal wording before it is relied on.
- Top bar, Home 37291 and product layout 37296 now say "Free shipping on orders of 900 THB or more".
- Contact page 36167 translated to English 2026-12-21 and aligned with the policies (FAQ: removed the "925 silver and earrings cannot be returned" item, refund timing 7-14 business days, payment methods via Stripe and Omise, pre-order non-returnable). Old Home pages 35785, 37274 and 36286 moved to the trash (unused menus only; front page is 37291). Top bar and layouts now say "Returns within 7 days" (no exchange). Flat rate shipping title is now "Standard shipping" (not seen at checkout).

## Rollback
- Every change was made through a change journal that keeps 30 days of history. Ask the site owner or an admin session to restore by operation if needed. Group ids are not published here.

## Open items
1. Newsletter success path never seen. Needs a real test address from the user. A test with a made-up address gave "Something went wrong" (inferred cause: Mailchimp rejects fake addresses; not verified).
2. Facebook login not tested end to end (needs real Facebook account and cookie consent).
3. Rendered emails and sale/success notices at runtime not viewed (mobile /shop/ and a product page were viewed 2026-12-21).
4. Thai alts removed may reduce Thai image-search traffic (no data to confirm; check Search Console).
5. Optional: upload `mockup_export/` to Google Drive (needs user go-ahead). A Drive search for "mockup" found nothing on 2026-12-21.
6. Still Thai or inconsistent on the live site (checked 2026-12-21): Thai pattern 36143; old Privacy page 3 (trash).

## Files in this repo
- `mockups/` : 7 Mockup HTML files and meta.json (the 7 pages 37277-37289 are on the site as private pages since 2026-12-21; public URLs return 404)
- `scripts/` : Playwright verification scripts
