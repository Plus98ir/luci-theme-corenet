# LuCI gotchas

- ui.menu.getChildren() resolves alias nodes to their target (no children) - walk raw `node.children[name]` for deeper levels.
- `network.wireless status` fails from the browser session; use `luci-rpc getWirelessDevices` (includes iwinfo per interface).
- Byte strings are wrapped in U+2066/U+2069 so they read right in RTL.
- Status include 29_ports.js: inline grid `minmax(70px,1fr)`, boxes max-width 100px, name head has style="font-weight:bold" (no background), images icons/port_{up,down,pse_up,pse_down}.svg.
- Zone-colored .ifacebox-head / .zonebadge carry `background` in their style attr - only those get dark text.
- ui.addNotification removes the box on `transitionend` only; base.css fades with an animation -> theme removes it on animationend (menu-corenet.js).
- Status image swap: MutationObserver replaces /resources/icons/{port_*,ethernet,bridge,switch,vlan,wifi,tunnel,wireguard,alias,vrf}[_disabled].svg and signal-*.svg with L.env.media + /icons/. loading.svg stays.
- 24.10 Software page is admin/system/opkg (25.12: package-manager); both have `#view button[data-command="update"]` (assumed for 24.10, untested).
