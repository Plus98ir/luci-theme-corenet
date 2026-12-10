# Keys (never the secret itself)

- APK signing private key: GitHub secret APK_SIGN_KEY; local backup .keys/corenet-private.pem (gitignored, build-only). Backed up elsewhere: unknown - ask Sadeq.
- Public key: corenet.pem (repo root, public, also in releases and the feed).
- private/ is gitignored (empty).
- opkg feed signing key (usign, fingerprint 138ddfc64ab85fc8): GitHub secret OPKG_SIGN_KEY; local backup .keys/corenet-opkg.key (gitignored). Generated on the router 2026-12-10 (temp files deleted there). Public: corenet-opkg.pub (repo root + releases + feed). Backed up elsewhere: unknown - ask Sadeq.
