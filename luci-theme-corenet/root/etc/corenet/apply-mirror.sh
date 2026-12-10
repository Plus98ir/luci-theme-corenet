#!/bin/sh
# CoreNet theme: re-apply the package mirror chosen in LuCI
# (System > Software > Package server). Called from /etc/rc.local, so the
# choice survives firmware upgrades: /etc/corenet/ and rc.local are kept,
# while a new firmware resets the feed list to downloads.openwrt.org.
M=$(cat /etc/corenet/mirror 2>/dev/null)
case "$M" in
	https://*) ;;
	*) exit 0 ;;
esac
case "$M" in
	*[!A-Za-z0-9.:/_-]*) exit 0 ;;
esac
for f in /etc/apk/repositories.d/distfeeds.list /etc/opkg/distfeeds.conf; do
	[ -f "$f" ] || continue
	grep -q 'https\?://downloads\.openwrt\.org/' "$f" || continue
	[ -f "$f.corenet-orig" ] || cp "$f" "$f.corenet-orig"
	sed -i "s#https\?://downloads\.openwrt\.org/#$M/#g" "$f"
	logger -t corenet "package feeds -> $M ($f)"
done
exit 0
