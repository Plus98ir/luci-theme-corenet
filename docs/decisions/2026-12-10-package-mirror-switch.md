# Package mirror switch in the theme

**Status:** active

- Decision: the theme can point the OpenWrt feeds at a whitelisted mirror (rpcd mirror_set); it offers this automatically when "Update lists" fails, and via a "Package server" button. Original list kept as <file>.corenet-orig.
- Why: downloads.openwrt.org is unreachable from Iranian networks; apk update hangs (Sadeq 2026-12-10 asked "if it doesn't answer, ask about mirrors").
- Mirrors: official, RWTH Aachen, Tencent, TUNA, USTC, BFSU (same tree incl. kmods). Arvan returned HTML, others 404 (tested 2026-12-10).
- Asked by: Sadeq.
