# Spec

Goal: a modern, bilingual (FA/EN) LuCI theme for OpenWrt 25.12+ in the corenetbase.com look.

Features
- Package server switch (mirrors) when downloads.openwrt.org does not answer.
- Dark / light / auto theme; FA/EN switch with RTL chrome (Vazirmatn).
- Accordion sidebar grouped by category + favorites (pin with the star); only one group open at a time.
- Ctrl+K / "/" menu search (EN + FA titles, keywords).
- Per-page help card (EN/FA description, warnings, optional custom notes via custom.js).
- Home dashboard on status/overview: internet, system, memory, storage, clients, proxy (PassWall/OpenClash/...), updates, Wi-Fi radios.
- Software page: "Upgrade all" (skips kmod-*/kernel), background run with log.
- Own login page.

Versions
- v1.0.0 (2026-11-12) first release; v1.1.0 (2026-11-12) upgrade all + accordion.
- v1.2.0 (2026-12-10) Iconoir icons, black dark mode, single-open accordion incl. favorites, Port status cards, package mirror switch, Dismiss fix, .ipk for 24.10.
- v1.3.0 (2026-12-10) mirror choice survives firmware upgrades, signed opkg feed for 24.10.
