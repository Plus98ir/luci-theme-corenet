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

<div dir="rtl">

**CoreNet یک تم مدرن و دوزبانه (فارسی / انگلیسی) برای پنل وب OpenWrt (یعنی LuCI) است.** منوی بالای صفحه را با یک منوی کناری گروه‌بندی‌شده عوض می‌کند و داشبورد زنده، جستجوی منو، کارت راهنما برای هر صفحه و دکمه‌ی **آپگرید همه** اضافه می‌کند. کل تم حدود ۱۵۰ کیلوبایت است.

### تازه‌ها

**نسخه‌ی ۱.۳.۱** (۲۹ آذر ۱۴۰۵)
- 📱 **نمایش کامل پینگ در موبایل (PassWall / PassWall 2):** اعداد Ping، TCPing و URL Test در Node List دیگر روی گوشی به شکل `10...` بریده نمی‌شوند.
- 🔔 **رفع گیر کردن دکمه‌ی Dismiss پیام‌ها:** باکس نوتیفیکیشن‌ها (مثل صفحه‌ی Traffic Quota) حتی وقتی انیمیشن سیستم خاموش است (`prefers-reduced-motion`) کاملاً حذف می‌شود و فضای خالی بالای صفحه باقی نمی‌ماند.
- ✨ **بهبودهای رابط کاربری و راست‌به‌چپ:** رفع اسکرول افقی ۵ پیکسلی در تمام صفحات، حذف خطوط دوتایی جدول‌های موبایل، خواناتر شدن فلش دکمه‌ی `Save & Apply ▾`، اصلاح تراز و ترتیب متن فارسی کارت اینترنت در داشبورد، هماهنگی رنگ نوار بالای مرورگر موبایل (`theme-color`) در حالت روشن، قفل اسکرول پس‌زمینه هنگام باز بودن منو/جستجو، و رفع قفل شدن دکمه‌ی ورود پس از برگشت مرورگر.

**نسخه‌ی ۱.۳.۰** (۱۹ آذر ۱۴۰۵)
- 🌍 **تعویض سرور پکیج:** اگر «Update lists…» جواب نگیرد (سرور downloads.openwrt.org در خیلی از جاها فیلتر یا کند است)، CoreNet میرورهای رسمی OpenWrt را از روی خود روتر تست می‌کند و با یک کلیک سوئیچ می‌کند. با دکمه‌ی **سرور پکیج** در صفحه‌ی System › Software هم هر وقت خواستید در دسترس است. آپدیتی که گیر کرده باشد خودکار متوقف می‌شود.
- 🔁 **میرور بعد از آپگرید فریم‌ور هم می‌ماند:** فریم‌ور جدید لیست فیدها را به سرور رسمی برمی‌گرداند؛ CoreNet در اولین بوت دوباره میرور شما را می‌گذارد (پوشه‌ی `/etc/corenet/` نگه داشته می‌شود و `/etc/rc.local` آن را اعمال می‌کند).
- 📦 **پشتیبانی از OpenWrt 24.10:** فایل `.ipk` و یک فید opkg امضاشده، تا کاربران 24.10 هم آپدیت را از داخل پنل بگیرند.

**نسخه‌ی ۱.۲.۰** (۱۹ آذر ۱۴۰۵)
- 🖤 **حالت تاریک مشکی:** مشکی و خاکستری خالص به‌جای سرمه‌ای.
- ✏️ **آیکون‌های Iconoir** در همه‌جا، حتی تصویرهای خود LuCI (پورت‌ها، اینترفیس‌ها، قدرت سیگنال وای‌فای).
- 🔌 **وضعیت پورت‌ها** به شکل کارت‌های جمع‌وجور و خوانا.
- 🧭 **همیشه فقط یک گروه منو باز است:** منتخب‌ها هم جزو آن‌اند؛ به‌طور پیش‌فرض گروه صفحه‌ی فعلی باز می‌شود.
- 🐞 **رفع باگ:** دکمه‌های زبان / پوسته / خروج در گوشی و PC در یک ردیف می‌مانند و دکمه‌ی **Dismiss** پیام‌ها دوباره کار می‌کند.

### امکانات

- 🧭 **منوی کناری گروه‌بندی‌شده:** هر صفحه آیکون دارد. گروه‌ها آکاردئونی‌اند؛ با باز کردن یکی بقیه بسته می‌شوند. هر صفحه‌ای را با ستاره‌ی ☆ کنارش به «منتخب‌ها» اضافه کنید.
- 🔎 **جستجوی منو:** `Ctrl+K` یا `/` را بزنید و فارسی یا انگلیسی تایپ کنید (`رمز`، `پسوال`، `wifi`، `backup`…). با کلیدهای جهت و Enter مستقیم به صفحه بروید.
- 📊 **داشبورد زنده در صفحه‌ی نمای کلی:** اینترنت و IP عمومی، مدت روشن بودن و بار پردازنده، حافظه‌ی رم، فضای ذخیره‌سازی (با هشدار بالای ۸۰٪)، دستگاه‌های متصل، رادیوهای وای‌فای با کانال و قدرت و تعداد کلاینت، وضعیت پروکسی (PassWall، PassWall 2، OpenClash، HomeProxy، Nikki) و تعداد آپدیت‌های پکیج.
- ⬆️ **آپگرید همه:** دکمه‌ای کنار «Update lists…» در صفحه‌ی نرم‌افزارها. اول لیست پکیج‌ها را نشان می‌دهد، ماژول‌های کرنل را رد می‌کند، `apk upgrade` را روی خود روتر در پس‌زمینه اجرا می‌کند و گزارش زنده می‌دهد؛ اگر پنل وسط کار ری‌استارت شود هم آپگرید ادامه پیدا می‌کند.
- 🌍 **تعویض سرور پکیج:** اگر «Update lists…» جواب نگیرد (سرور downloads.openwrt.org فیلتر یا کند باشد)، CoreNet میرورهای رسمی را از روی خود روتر تست می‌کند و با یک کلیک سوئیچ می‌کند؛ با دکمه‌ی **سرور پکیج** هم هر وقت خواستید در دسترس است. لیست اصلی نگه داشته می‌شود.
- 💡 **راهنما در هر صفحه:** یک کارت کوتاه توضیح می‌دهد صفحه چه کاری می‌کند و برای تنظیمات حساس (WAN، فایروال، فلش و…) هشدار می‌دهد.
- 🌐 **فارسی / انگلیسی:** با یک کلیک منو، راهنما و داشبورد عوض می‌شوند. در حالت فارسی چیدمان راست‌به‌چپ می‌شود و عددها فارسی‌اند. فونت وزیرمتن داخل تم است و بدون اینترنت هم کار می‌کند.
- 🌗 **تیره · روشن · خودکار**، 📱 **مناسب موبایل** با منوی کشویی و نوار ثابت Save & Apply، 🔐 **صفحه‌ی ورود اختصاصی**.
- 🧩 **سازگار با همه‌ی برنامه‌ها:** روی اجزای استاندارد LuCI ساخته شده و همه‌ی اپ‌ها، از جمله اپ‌های Lua مثل پسوال، بدون مشکل کار می‌کنند.

### نصب

**از پنل وب (ساده‌ترین روش)**

۱. در **System › Administration › Repo Public Keys** این کلید را یک بار اضافه کنید (پکیج‌های CoreNet با آن امضا می‌شوند):

</div>

```
-----BEGIN PUBLIC KEY-----
MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEddziHMBCZj3GlDV2RsEBaoz1O2MP
QrpFaEhmFk9456QWGmnq9HSk6ECbrauI9sN+2+KPvVDnyKDP75yLtu2lNA==
-----END PUBLIC KEY-----
```

<div dir="rtl">

۲. فایل `.apk` را از [Releases](https://github.com/Plus98ir/luci-theme-corenet/releases/latest) دانلود کنید و از **System › Software › Upload Package…** نصب کنید. روی **OpenWrt 24.10** به‌جای آن فایل `.ipk` را بگیرید (کلید لازم نیست، مرحله‌ی ۱ را رد کنید).<br>
۳. در **System › System › Language and Style** تم **CoreNet** را انتخاب کنید و صفحه را با `Ctrl+F5` دوباره باز کنید.

**آپدیت خودکار در صفحه‌ی نرم‌افزارها:** این خط را به فایل `/etc/apk/repositories.d/customfeeds.list` اضافه کنید تا نسخه‌های جدید بعد از «Update lists…» در تب Updates بیایند:

</div>

```
https://corenetbase.com/luci-theme-corenet/apk/packages.adb
```

<div dir="rtl">

**آپدیت روی OpenWrt 24.10 (opkg):** این کلید را یک بار در **System › Administration › Repo Public Keys** بگذارید:

</div>

```
untrusted comment: CoreNet opkg feed key
RWQTjd/GSrhfyNPEfnD9ixBDZUAsrAzQVdB0AIdxKXO+HsR3HBTT2Hxm
```

<div dir="rtl">

و این خط را به `/etc/opkg/customfeeds.conf` اضافه کنید (System › Software › Configure opkg…):

</div>

```
src/gz corenet https://corenetbase.com/luci-theme-corenet/ipk
```

<div dir="rtl">

**از SSH:**

</div>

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

<div dir="rtl">

### تنظیمات

- **زبان پیش‌فرض:** `uci set luci.corenet.lang=fa` (مقدارها: `auto`، `fa`، `en`) و بعد `uci commit luci`. هر مرورگر می‌تواند با دکمه‌ی زبان آن را عوض کند.
- **تم پیش‌فرض:** `uci set luci.corenet.theme=dark` (مقدارها: `dark`، `light`، `auto`).
- **یادداشت‌های خودتان روی صفحه‌ها:** فایل `/www/luci-static/corenet/custom.js` را بسازید و `window.CN_NOTES` را با مسیر صفحه و متن فارسی و انگلیسی پر کنید (نمونه در بخش انگلیسی). منتخب‌های پیش‌فرض هم با `window.CN_PINS` در همین فایل تعیین می‌شوند.
- **میرور پکیج:** System › Software › **سرور پکیج**. انتخاب در `/etc/corenet/mirror` ذخیره می‌شود و لیست اصلی با نام `distfeeds.list.corenet-orig` نگه داشته می‌شود. برای برگشت، *downloads.openwrt.org* را انتخاب کنید.
- **اجرای یک دستور بعد از «آپگرید همه»:** فایل اجرایی `/etc/corenet/post-upgrade` بسازید؛ بعد از هر آپگرید موفق اجرا می‌شود.

### نیازمندی‌ها

OpenWrt نسخه‌ی **۲۵.۱۲ یا جدیدتر** (فایل `.apk`) یا **۲۴.۱۰** (فایل `.ipk`، مدیر پکیج opkg). پکیج به معماری وابسته نیست و روی همه‌ی روترها نصب می‌شود.

### مجوز

Apache-2.0. استایل پایه‌ی اجزای فرم از `luci-theme-bootstrap` گرفته شده و فونت وزیرمتن (OFL) است.

</div>
