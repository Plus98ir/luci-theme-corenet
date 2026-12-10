# Router (test device)

- root@192.168.30.1 (OpenWrt 25.12, x86_64 SDK target). CoreNet installed via LuCI upload, default theme, in /etc/thirdparty.
- Deploy files directly: `tar -cf - -C luci-theme-corenet/htdocs . | ssh root@192.168.30.1 'tar -xf - -C /www'` (ucode -> /usr/share/ucode/luci, root -> /). Then `rm -rf /tmp/luci-*` if templates changed.
- Screenshots: Playwright (pip, channel=chrome) with a temp ubus session cookie `sysauth_http` (ubus call session create, grant access-group all + ubus/uci/file *). Destroy the session after. Pattern: scratchpad readme_shots.py.
- uclient-fetch `wget` times out to github.com; `curl -L` works.
- 2026-11-12: all 59 menu pages load without JS errors (EN/FA, dark/light, 390px mobile).
- Test session gotcha: granting access-group "*" is NOT enough (LuCI checks named groups -> 403 + X-LuCI-Login-Required). Grant every group name from /usr/share/rpcd/acl.d/*.json (ucode loop), plus ubus/uci/file *. Playwright: launch with --no-proxy-server (PC has http_proxy 127.0.0.1:10807).
- Don't `rm -rf /tmp/luci-*` / restart uhttpd without need - it was not the cause of anything.
- 2026-12-10: downloads.openwrt.org (Fastly 151.101.x) times out from the router (TLS hangs) -> apk update hangs, LuCI shows "XHR request aborted by browser" (uhttpd script_timeout 60). Working mirrors: ftp.halifax.rwth-aachen.de/openwrt (fastest), mirrors.cloud.tencent.com/openwrt, mirrors.tuna.tsinghua.edu.cn/openwrt, mirrors.ustc.edu.cn/openwrt. PassWall feeds go through /www/cgi-bin/sf-mirror (redirect CGI in /etc/thirdparty).
- 2026-12-10: router now uses the RWTH mirror (switched with the theme; original /etc/apk/repositories.d/distfeeds.list.corenet-orig).
- 2026-12-10 storage check: overlay 33.0M/51.1M (15.5M free). Theme ~356 KB; only extra from our work = distfeeds.list.corenet-orig (834 B). Big items are PassWall's (xray 30 MB, geoip/geosite 24 MB) and /etc/thirdparty/apk cache (~3.9 MB: geoview, passwall2, aurora, corenet 1.1.0, tcping) used by /etc/thirdparty/reinstall.sh after sysupgrade.
- Risk: reinstall.sh runs `apk update` on distfeeds.list, which a sysupgrade resets to downloads.openwrt.org (blocked) -> post-sysupgrade reinstall may fail. Offered Sadeq a mirror fallback in reinstall.sh (not done yet).
- 2026-12-10 evening: Aurora removed; reinstall.sh runs /etc/corenet/apply-mirror.sh first; rc.local has the CoreNet apply-mirror line at the top; /etc/corenet/mirror = RWTH.
