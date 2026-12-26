# YUEBINMODA — static website

Static, display-only version of the YUEBINMODA (Dongguan Yuebin Garments Co., Ltd.) website, published with GitHub Pages.

- Live site: https://hnximi.github.io/yuebin/
- Languages: English (`/`), 简体中文 (`/zh_cn/`), 日本語 (`/ja/`)
- Pages: home, 7 categories, 12 products, 3 info pages — per language (69 pages total)

## Structure

```
index.html                  English home
categories/<id>/index.html  category listing
products/<id>/index.html    product detail
pages/<id>/index.html       About / Distribution information / Terms of use
zh_cn/ , ja/                localized copies
assets/                     site.css + site.js (static interactions), theme/*.css (base theme), home/*.webp (home photos)
vendor/ fonts/              JS libraries / fonts
cache/ image/ upload/       optimized images (WebP)
sitemap.xml robots.txt 404.html .nojekyll
```

## What changed vs. the original PHP storefront

- Pure static HTML/CSS/JS — no PHP, database, session, cart, login, checkout, wishlist, search or live-chat backend.
- Platform signatures removed: generated HTML comments, generator meta tags and vendor folder names are not published.
- Product prices are shown directly (previously required login); stock/quantity/add-to-cart removed; inquiry buttons (WhatsApp / email) added on product pages.
- Product gallery, category grid/list switch, hero slider, mobile menu, language switcher (EN / 中文 / 日本語) work fully client-side.
- Images converted to WebP and resized; total site payload reduced from ~690 MB of source uploads to ~10 MB.
- SEO: per-page titles/descriptions, canonical + hreflang alternates, Open Graph/Twitter cards, JSON-LD (Organization / Product), sitemap.xml.

## Local preview

Any static server works, e.g. `python -m http.server` from a parent folder that maps this repo to `/yuebin/`.
