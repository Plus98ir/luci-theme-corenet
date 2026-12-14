# Build / CI / feed

- No apk-tools mkpkg on router or PC (no WSL/Docker): build with the OpenWrt SDK in GitHub Actions (.github/workflows/build.yml, x86_64 25.12.6 SDK).
- CI signs with secret APK_SIGN_KEY, verifies with corenet.pem; tag v* -> release (apk + corenet.pem).
- apk feed: CI runs `apk mkndx --sign-key`, publishes pages/apk to gh-pages -> https://corenetbase.com/luci-theme-corenet/apk/packages.adb (via Cloudflare). Users add it to customfeeds.list.
- LuCI Software upload runs plain `apk add` -> users add corenet.pem once in System > Administration > Repo Public Keys.
- LUCI_MINIFY_CSS:=0 - csstidy merged the two Vazirmatn @font-face rules and dropped the regular weight.
- keep_files: false wipes gh-pages each release - a web page must be added to the workflow pages dir.
- From v1.2.0 CI has 3 jobs: build (apk, 25.12 SDK, signs + feed), ipk (latest 24.10 SDK, unsigned ipk), release (needs both; apk + ipk + corenet.pem).
- Feeds on gh-pages are published only by the release job (tags): pages-apk (apk + packages.adb + corenet.pem + .nojekyll) and pages-ipk (ipk + Packages(.gz) + Packages.sig + corenet-opkg.pub). ipkg-make-index.sh needs MKHASH=<sdk>/staging_dir/host/bin/mkhash.
- workflow_dispatch on main = test build (no release, no feed publish).
- From 2026-12-14 the feeds are published by .github/workflows/feed.yml (not build.yml): signs the latest releases of luci-theme-corenet AND luci-app-traffic-quota (unsigned-*.apk) into one feed, writes versions.txt; runs after a tagged Build, every 3 h (skips when versions.txt unchanged) and by hand.
- Never reuse a package file name with new content: Cloudflare edges keep the old .apk (ADB integrity error).
