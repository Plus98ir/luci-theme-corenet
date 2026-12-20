<h1 align="center">CoreNet — LuCI theme for OpenWrt</h1>

<p align="center"><a href="https://hits.sh/github.com/Plus98ir/luci-theme-corenet/"><img src="https://hits.sh/github.com/Plus98ir/luci-theme-corenet.svg?style=for-the-badge&label=views&color=f38020" alt="Views"></a> <a href="https://corenetbase.com/#support"><img src="https://img.shields.io/badge/support-buy%20me%20a%20coffee-e11d2a?style=for-the-badge&logo=buymeacoffee&logoColor=white" alt="Support"></a> <a href="https://github.com/Plus98ir/luci-theme-corenet/releases/latest"><img src="https://img.shields.io/github/v/release/Plus98ir/luci-theme-corenet?style=for-the-badge&label=release&color=8b7cf6" alt="Latest release"></a> <a href="https://openwrt.org/"><img src="https://img.shields.io/badge/OpenWrt-25.12%2B%20apk%20%C2%B7%2024.10%20ipk-00b5e2?style=for-the-badge" alt="OpenWrt 25.12+ apk, 24.10 ipk"></a></p>

<div align="center">

[<img src="https://flagcdn.com/w40/us.png" width="20" alt=""> &nbsp;**English**](README.md) &nbsp;&nbsp;|&nbsp;&nbsp; [<img src="https://flagcdn.com/w40/ir.png" width="20" alt=""> &nbsp;**فارسی**](README.fa.md)

</div>

<details>
<summary><b>☕ Support · حمایت</b> — USDT (TRC20) / TRX</summary>
<br>
<p align="center"><img src="https://raw.githubusercontent.com/Plus98ir/.github/main/tron-qr.png" width="200" alt="TRON address QR"></p>

```
TA53aFyGNfSAcrCaJi9QmA9x5W47nPJcf7
```

> [!WARNING]
> **TRON network only.** Sending from ERC20 / BEP20 will lose the funds.<br>
> **فقط شبکه‌ی TRON.** ارسال از ERC20 یا BEP20 پول را از بین می‌برد.

</details>

![CoreNet](luci-theme-corenet.png)

**CoreNet is a modern, bilingual (English / Persian) theme for the OpenWrt web interface (LuCI).** It replaces the top menu with a grouped sidebar, adds a live dashboard, a menu search, a help card on every page and an **Upgrade all** button — and it is only ~150 KB.

### What's new

**v1.3.1** (2026-12-20)
- 📱 **Mobile ping display (PassWall / PassWall 2)** — Ping, TCPing and URL Test values in Node List no longer truncate to `10...` on phones and narrow screens.
- 🔔 **Notification Dismiss** — dismissed banners (such as on Traffic Quota or Software) now always disappear cleanly, including when OS reduced-motion is enabled (`prefers-reduced-motion: reduce`).
- ✨ **UI & RTL polish** — eliminated a +5 px horizontal overflow from `#cn-top`, cleaned up double borders on mobile tables, improved contrast on the `Save & Apply ▾` dropdown arrow, fixed Persian RTL alignment/bidi on the dashboard, synced mobile `theme-color` in light mode, locked background scroll when the mobile menu/search is open, and fixed browser Back button state on the login form.

**v1.3.0** (2026-12-10)
- 🌍 **Package server switch** — if *Update lists…* gets no answer (downloads.openwrt.org is blocked or slow in many places), CoreNet tests the official OpenWrt mirrors from the router and offers to switch with one click. Also any time with the **Package server** button on System › Software. A stuck update is stopped automatically.
- 🔁 **The mirror survives firmware upgrades** — a new firmware resets the feed list to the official server; CoreNet puts your mirror back on the first boot (`/etc/corenet/` is kept and `/etc/rc.local` re-applies it).
- 📦 **OpenWrt 24.10 support** — a `.ipk` build and a signed opkg feed, so 24.10 users get updates in System › Software too.

**v1.2.0** (2026-12-10)
- 🖤 **Black dark mode** — pure black and neutral grays instead of navy.
- ✏️ **Iconoir icons** everywhere, including LuCI's own status pictures (ports, interfaces, Wi-Fi signal).
- 🔌 **Port status** as compact, readable cards.
- 🧭 **One open menu group at a time** — Favorites take part too; the group of the current page opens by default.
- 🐞 Fixes: the Language / Theme / Log out buttons stay on one row (desktop + phone), the **Dismiss** button on notifications works again.

### Screenshots

| Dashboard (dark) | Dashboard in Persian (RTL) |
|---|---|
| ![Dashboard](docs/img/dashboard-en.png) | ![Dashboard FA](docs/img/dashboard-fa.png) |
| **Menu search (Ctrl+K)** | **Light theme + Upgrade all** |
| ![Search](docs/img/search.png) | ![Light](docs/img/light-software.png) |
| **Package server (mirror switch)** | **Login page** |
| ![Package server](docs/img/mirror-fa.png) | ![Login](docs/img/login.png) |

| Mobile | Mobile menu | Help card |
|---|---|---|
| <img src="docs/img/mobile-dashboard.png" width="260"> | <img src="docs/img/mobile-menu.png" width="260"> | <img src="docs/img/help-fa.png" width="420"> |

### Features

| | |
|---|---|
| 🧭 **Grouped sidebar** | Icons for every page, accordion groups (opening one closes the others), and **Favorites**: pin any page with the ☆ next to it. |
| 🔎 **Menu search** | Press `Ctrl+K` or `/` and type in English or Persian (`wifi`, `رمز`, `backup`, `پسوال`…). Arrow keys + Enter to jump. |
| 📊 **Live dashboard** | On Status › Overview: internet + public IP, uptime and load, memory, storage (warns above 80 %), connected clients, Wi-Fi radios with channel / power / clients, proxy status (PassWall, PassWall 2, OpenClash, HomeProxy, Nikki) and available package updates. |
| ⬆️ **Upgrade all** | A button next to *Update lists…* on System › Software. Shows the list first, skips kernel modules, runs `apk upgrade` on the router in the background with a live log, and keeps going even if the web panel restarts. |
| 🌍 **Package server switch** | If *Update lists…* gets no answer (downloads.openwrt.org blocked or slow), CoreNet tests official mirrors from the router and offers to switch with one click — also available any time with the **Package server** button. The original feed list is kept. |
| 💡 **Help on every page** | A short card explains what the page does, with warnings for risky settings (WAN, firewall, flashing…). Bilingual. |
| 🌐 **English / Persian** | One click switches the menus, help and dashboard; Persian mirrors the layout to right-to-left and uses Persian digits. Vazirmatn font is built in (works offline). |
| 🌗 **Dark · Light · Auto** | Remembered per browser. |
| 📱 **Mobile ready** | Slide-out menu, stacked forms, scrollable tabs and a sticky *Save & Apply* bar. |
| 🔐 **Own login page** | Clean, centered login with the router name and model. |
| 🧩 **Works with everything** | Built on the standard LuCI widgets, so every app (including Lua apps like PassWall) keeps working. |

### Install

**From the web panel (easiest)**

1. **System › Administration › Repo Public Keys** — paste this key once (CoreNet packages are signed with it):
   ```
   -----BEGIN PUBLIC KEY-----
   MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEddziHMBCZj3GlDV2RsEBaoz1O2MP
   QrpFaEhmFk9456QWGmnq9HSk6ECbrauI9sN+2+KPvVDnyKDP75yLtu2lNA==
   -----END PUBLIC KEY-----
   ```
2. Download the `.apk` from [Releases](https://github.com/Plus98ir/luci-theme-corenet/releases/latest), then **System › Software › Upload Package…**
   On **OpenWrt 24.10** take the `.ipk` file instead (no key needed, skip step 1).
3. **System › System › Language and Style** → pick **CoreNet**, then reload the page with `Ctrl+F5`.

**Get updates in System › Software** — add this line to `/etc/apk/repositories.d/customfeeds.list`:
```
https://corenetbase.com/luci-theme-corenet/apk/packages.adb
```
New versions then show up in the *Updates* tab after *Update lists…*.

**Updates on OpenWrt 24.10 (opkg)** — paste this key once in **System › Administration › Repo Public Keys**:
```
untrusted comment: CoreNet opkg feed key
RWQTjd/GSrhfyNPEfnD9ixBDZUAsrAzQVdB0AIdxKXO+HsR3HBTT2Hxm
```
and add this line to `/etc/opkg/customfeeds.conf` (System › Software › Configure opkg…):
```
src/gz corenet https://corenetbase.com/luci-theme-corenet/ipk
```

**From SSH**
```sh
curl -sL -o /etc/apk/keys/corenet.pem https://github.com/Plus98ir/luci-theme-corenet/releases/latest/download/corenet.pem
echo https://corenetbase.com/luci-theme-corenet/apk/packages.adb >> /etc/apk/repositories.d/customfeeds.list
apk update && apk add luci-theme-corenet

# OpenWrt 24.10 (opkg)
curl -sL -o /tmp/corenet-opkg.pub https://github.com/Plus98ir/luci-theme-corenet/releases/latest/download/corenet-opkg.pub
opkg-key add /tmp/corenet-opkg.pub
echo 'src/gz corenet https://corenetbase.com/luci-theme-corenet/ipk' >> /etc/opkg/customfeeds.conf
opkg update && opkg install luci-theme-corenet
```

### Settings

| What | How |
|---|---|
| Default language | `uci set luci.corenet.lang=fa` (`auto` / `fa` / `en`) and `uci commit luci`. Each browser can still switch with the button. |
| Default theme | `uci set luci.corenet.theme=dark` (`dark` / `light` / `auto`). |
| Your own notes on pages | Create `/www/luci-static/corenet/custom.js`:<br>`window.CN_NOTES = { 'admin/network/wireless': { en: 'Keep 2.4 GHz at 20 dBm', fa: '...' } };` |
| Default favorites | In the same file: `window.CN_PINS = [ 'admin/status/overview', 'admin/network/wireless' ];` |
| Package mirror | System › Software › **Package server**. The choice is stored in `/etc/corenet/mirror`; the original feed list is kept as `distfeeds.list.corenet-orig`. Pick *downloads.openwrt.org* to go back. |
| Run something after *Upgrade all* | Make `/etc/corenet/post-upgrade` executable — it runs after a successful upgrade. |

### Requirements

OpenWrt **25.12 or newer** (`.apk`) or **24.10** (`.ipk`, opkg). The package is architecture-independent (`noarch`), so it installs on every router model.

### Build from source

The package follows the LuCI feed layout (`luci-theme-corenet/Makefile`). Copy it into `package/` of an OpenWrt SDK with the `luci` feed installed and run `make package/luci-theme-corenet/compile`. The GitHub workflow in `.github/workflows/build.yml` does exactly this for OpenWrt 25.12 (apk) and 24.10 (ipk), signs the packages and publishes both feeds.

### License

Apache-2.0. The base widget styles come from `luci-theme-bootstrap` (Apache-2.0), font: Vazirmatn (OFL).
