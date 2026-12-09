# Design

- Package layout: see CLAUDE.md "Layout".
- menu-corenet.js is loaded by header/footer; it builds nav from ui.menu, renders help (help.js CN_HELP), palette, dashboard (rpc: system info/board, network.interface dump, luci-rpc DHCP/wireless, iwinfo, luci init/process list, luci.corenet upgrades).
- rpcd ucode `luci.corenet`: `upgrades` (apk/opkg list, cached 30 min in /tmp), `upgrade_start` (writes /tmp/corenet-upgrade.sh, setsid background, survives rpcd/uhttpd restarts), `upgrade_status` (log + EXIT code); optional hook /etc/corenet/post-upgrade.
- LuCI status images (`/luci-static/resources/icons/*.svg`) are swapped at runtime for `/luci-static/corenet/icons/*.svg` (Iconoir) by a MutationObserver in menu-corenet.js.
- CI / apk feed: memory/build.md.
