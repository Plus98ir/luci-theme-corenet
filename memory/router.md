# Router (test device)

- root@192.168.30.1 (OpenWrt 25.12, x86_64 SDK target). CoreNet installed via LuCI upload, default theme, in /etc/thirdparty.
- Deploy files directly: `tar -cf - -C luci-theme-corenet/htdocs . | ssh root@192.168.30.1 'tar -xf - -C /www'` (ucode -> /usr/share/ucode/luci, root -> /). Then `rm -rf /tmp/luci-*` if templates changed.
- Screenshots: Playwright (pip, channel=chrome) with a temp ubus session cookie `sysauth_http` (ubus call session create, grant access-group all + ubus/uci/file *). Destroy the session after. Pattern: scratchpad readme_shots.py.
- uclient-fetch `wget` times out to github.com; `curl -L` works.
- 2026-11-12: all 59 menu pages load without JS errors (EN/FA, dark/light, 390px mobile).
