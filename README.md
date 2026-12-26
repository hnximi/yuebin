# YUEBINMODA — static website

Static, display-only version of the YUEBINMODA (Dongguan Yuebin Garments Co., Ltd.) website, published with GitHub Pages.

- Live site: https://yuebin.cc.cd/
- Languages: English (`/`), 简体中文 (`/zh_cn/`), 日本語 (`/ja/`)
- Pages: home, 7 categories, 12 products, 3 info pages — per language (69 pages total)

## Structure

```
index.html                  English home
categories/<id>/index.html  category listing
products/<id>/index.html    product detail
pages/<id>/index.html       About Us / Shipping & Delivery / Terms & Conditions
zh_cn/ , ja/                localized copies
assets/                     site.css + site.js (static interactions), theme/*.css (base theme), home/*.webp (home photos)
vendor/ fonts/              JS libraries / fonts
cache/ image/ upload/       optimized images (WebP)
sitemap.xml robots.txt 404.html .nojekyll
```

## What changed vs. the original PHP storefront

- Pure static HTML/CSS/JS — no PHP, database, session, cart, login, checkout, wishlist, search or live-chat backend.
- Platform signatures removed: generated HTML comments, generator meta tags and vendor folder names are not published.
- Pure showcase / promotional site: prices, stock and minimum-order wording are not shown; product pages present the style with SKU, category, service info and phone / email contact buttons.
- Social media links removed — buyers reach the factory by phone or email only.
- Home page built around the factory story: Southeast Asian style, 20+ years of design and production, OEM / ODM / in-house collection, five-step process, export markets and buyer FAQ (fully responsive on mobile).
- About Us, Shipping & Delivery and Terms & Conditions pages rewritten in English, Chinese and Japanese.
- Product gallery, category grid/list switch, hero slider, mobile menu, language switcher (EN / 中文 / 日本語) work fully client-side.
- Images converted to WebP and resized; total site payload reduced from ~690 MB of source uploads to ~10 MB.
- SEO: per-page titles/descriptions, canonical + hreflang alternates, Open Graph/Twitter cards, JSON-LD (Organization / Product), sitemap.xml.

## Local preview

The site is built for the domain root. Any static server works, e.g. run `python -m http.server 8000` inside this folder and open http://127.0.0.1:8000/.
