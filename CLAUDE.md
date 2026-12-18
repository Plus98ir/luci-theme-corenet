# LuCI-Theme-CoreNet — CLAUDE

CoreNet: a LuCI theme for OpenWrt 25.12+ (ucode templates, apk). Dark/light/auto, FA/EN with RTL chrome, grouped accordion sidebar + favorites, Ctrl+K menu search, per-page bilingual help cards, home dashboard, "Upgrade all" on the Software page. Look follows corenetbase.com: dark navy, red→orange brand gradient, blue→violet primary, site logo, Vazirmatn, Iconoir icons (MIT).

Read next: TASKS.md → latest journal/ month → memory/README.md. Docs index: docs/README.md.

## Layout (luci.mk feed package)
- `luci-theme-corenet/Makefile` - LuCI feed Makefile (PKG_VERSION: never bump without asking).
- `ucode/template/themes/corenet/` - header.ut, footer.ut, sysauth.ut (own login page, plain POST form).
- `htdocs/luci-static/corenet/` - base.css (= bootstrap cascade.css, Apache-2.0, keeps widget mechanics), base-mobile.css, corenet.css (our layer; maps bootstrap vars to --cn-* tokens), help.js (CN_HELP: per-path fa title, icon key, en/fd descriptions, w/fw warnings, k keywords), icons/ (Iconoir SVGs that replace LuCI's status images), logo.svg, fonts/Vazirmatn 400/700.
- `htdocs/luci-static/resources/menu-corenet.js` - ICON map (Iconoir), nav, tabs, crumbs, help card, palette, lang/theme switch, dashboard, LuCI image swap.
- `root/usr/share/rpcd/ucode/luci.corenet` - upgrades / upgrade_start / upgrade_status. ACL in root/usr/share/rpcd/acl.d/.
- `root/etc/uci-defaults/30_luci-theme-corenet` - registers luci.themes.CoreNet + `luci.corenet` section (lang auto|fa|en, theme dark|light|auto). Does NOT make it the default theme.
- Optional local file `/www/luci-static/corenet/custom.js` (not packaged): `window.CN_NOTES = { 'menu/path': {en, fa} }`, `window.CN_PINS = [...]`.

## Rules
- Icons: Iconoir only (regular, stroke 1.5). Source: npm package `iconoir` (scratch download), copy the inner markup into ICON / header.ut / icons/*.svg.
- Project page: `site/` (bilingual FA/EN) published to `gh-pages` at `https://corenetbase.com/luci-theme-corenet/` via `.github/workflows/pages.yml` (`keep_files: true` preserves `apk/`, `ipk/`, `versions.txt`; `feed.yml` also copies `site/.` into `pages/`).
- Write workflow files with explicit UTF-8 (python open() default on Windows is cp1252).
- Deploy + screenshot steps: memory/router.md. Build/CI/feed: memory/build.md. LuCI gotchas: memory/luci.md.
