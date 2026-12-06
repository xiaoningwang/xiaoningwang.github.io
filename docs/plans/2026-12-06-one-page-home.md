# Single-page academic home — Implementation Plan

> **For Codex:** Implement the authorized website change in this session, using the executing-plans workflow for implementation and verification.

**Goal:** Show all six navigation sections on the home page so visitors can read by scrolling and use the header to jump between sections.

**Architecture:** Extract the existing page bodies into shared Liquid includes. Both the continuous home page and the existing standalone routes render those includes. Use ordinary hash links, a fixed-height-independent sticky header, and progressive navigation enhancement; the complete content renders without JavaScript.

**Tech Stack:** GitHub Pages, Jekyll, Liquid, HTML, CSS, browser JavaScript.

---

## 1. Share the existing content
- Extract CV, publications, teaching, blog, and resources into `_includes/one-page/`.
- Leave each page's front matter and existing URL intact.
- Render the existing Scholar Hero product data as its own home-page section.
- Share the six book entries between the standalone book page and the Publications body, so the full bibliography appears directly in the home page.
- Preserve the original home page's course and student-work resources within Teaching.

## 2. Assemble the continuous home page
- Update `_pages/about.md` with introduction, CV, Publications, Teaching, Scholar Hero, Blog, and Links, in header order.
- Merge WeChat articles and local blog posts into one home-page list sorted by normalized publication date. Show five recent entries and keep the remaining entries in one native disclosure; retain the standalone blog's original archive layout.
- Keep the Chinese introduction, without the English summary or the scrolling hint. Remove the redundant paper-list link from the books section.
- Keep the home page's full course list behind a native disclosure while leaving core course cards visible. Retain the standalone teaching page's expanded list.
- Use compact spacing for the home page's research resources, including its introduction, category headings, cards, and reading shelf.
- Adjust embedded heading levels and resolve the publications/resources `books` ID collision.

## 3. Implement navigation
- Update `_data/navigation.yml` and `_includes/masthead.html` to use home-page hash URLs.
- Add `assets/css/one-page.css` and `assets/js/one-page.js` through the custom head.
- Keep navigation visible while scrolling, handle small screens without hiding menu items, offset anchor targets by the measured header height, respect reduced motion, and identify the current section.
- Offset the fixed desktop author sidebar below the measured header height and preserve the avatar's natural aspect ratio.

## 4. Verify and publish
- Check JavaScript syntax and render a preview using the existing published section content.
- Verify unique IDs, matching header targets, section order, full article counts, content retention, and standalone routes.
- Inspect desktop/mobile navigation when browser preview is available.
- Publish a single atomic source commit, wait for GitHub Pages, and inspect the served HTML and assets.

Browser checks cover 1440px desktop, 390px and 320px mobile, keyboard navigation, reduced motion, no-JavaScript rendering, and navigation from the retained standalone routes.
