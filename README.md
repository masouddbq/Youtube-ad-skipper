# YouTube Ad Skipper Extension

A Chrome extension that automatically skips YouTube ads using vanilla JavaScript.

## Features / ویژگی‌ها

- ✅ Auto-skip skippable ads / رد کردن خودکار تبلیغات قابل رد
- ✅ Close overlay ads / بستن تبلیغات روی صفحه
- ✅ Remove banner ads / حذف تبلیغات بنر
- ✅ Mute unskippable ads / بی‌صدا کردن تبلیغات غیرقابل رد
- ✅ Speed up video ads / سرعت بخشیدن به تبلیغات ویدیویی
- ✅ Beautiful modern UI / رابط کاربری زیبا و مدرن

## Installation / نصب

### English Instructions:

1. **Download the extension files** to a folder on your computer
2. **Open Chrome** and go to `chrome://extensions/`
3. **Enable "Developer mode"** (toggle in the top right)
4. **Click "Load unpacked"** and select the folder containing the extension files
5. **The extension is now installed!** You'll see the icon in your toolbar

### دستورالعمل فارسی:

1. **فایل‌های افزونه را دانلود کنید** و در یک پوشه در کامپیوترتان ذخیره کنید
2. **کروم را باز کنید** و به آدرس `chrome://extensions/` بروید
3. **حالت توسعه‌دهنده را فعال کنید** (دکمه در گوشه بالا سمت راست)
4. **روی "Load unpacked" کلیک کنید** و پوشه حاوی فایل‌های افزونه را انتخاب کنید
5. **افزونه نصب شد!** آیکون آن را در نوار ابزار خواهید دید

## How to Use / نحوه استفاده

1. **Go to YouTube** - Navigate to any YouTube video
2. **The extension works automatically** - No need to click anything
3. **Check the popup** - Click the extension icon to see statistics
4. **Toggle on/off** - Use the toggle switch in the popup to enable/disable

### فارسی:
1. **به یوتیوب بروید** - به هر ویدیوی یوتیوبی بروید
2. **افزونه خودکار کار می‌کند** - نیازی به کلیک روی چیزی نیست
3. **پاپ‌آپ را بررسی کنید** - روی آیکون افزونه کلیک کنید تا آمار را ببینید
4. **فعال/غیرفعال کردن** - از دکمه در پاپ‌آپ برای فعال/غیرفعال کردن استفاده کنید

## Files / فایل‌ها

- `manifest.json` - Extension configuration / تنظیمات افزونه
- `content.js` - Main ad-blocking script / اسکریپت اصلی مسدودکننده تبلیغات
- `popup.html` - Extension popup interface / رابط پاپ‌آپ افزونه
- `popup.js` - Popup functionality / عملکرد پاپ‌آپ
- `icon16.png`, `icon48.png`, `icon128.png` - Extension icons / آیکون‌های افزونه

## How it Works / نحوه کارکرد

The extension uses several techniques to handle YouTube ads:

1. **DOM Observation** - Watches for ad elements appearing on the page
2. **CSS Injection** - Hides ad elements with CSS
3. **Button Clicking** - Automatically clicks skip/close buttons
4. **Video Manipulation** - Mutes and speeds up unskippable ads

### فارسی:
افزونه از چندین تکنیک برای مدیریت تبلیغات یوتیوب استفاده می‌کند:

1. **مشاهده DOM** - عناصر تبلیغاتی که در صفحه ظاهر می‌شوند را زیر نظر می‌گیرد
2. **تزریق CSS** - عناصر تبلیغاتی را با CSS مخفی می‌کند
3. **کلیک خودکار دکمه‌ها** - دکمه‌های رد/بستن را خودکار کلیک می‌کند
4. **دستکاری ویدیو** - تبلیغات غیرقابل رد را بی‌صدا و سریع می‌کند

## Notes / نکات

- This extension only works on YouTube
- It's built with vanilla JavaScript (no external dependencies)
- The extension respects YouTube's terms of service
- Works best with skippable ads

### فارسی:
- این افزونه فقط روی یوتیوب کار می‌کند
- با جاوااسکریپت خام ساخته شده (بدون وابستگی خارجی)
- افزونه قوانین خدمات یوتیوب را رعایت می‌کند
- بهترین عملکرد را با تبلیغات قابل رد دارد

## Troubleshooting / عیب‌یابی

If the extension doesn't work:
1. Make sure you're on YouTube
2. Refresh the page
3. Check if the extension is enabled in the popup
4. Try disabling and re-enabling the extension

### فارسی:
اگر افزونه کار نمی‌کند:
1. مطمئن شوید که روی یوتیوب هستید
2. صفحه را رفرش کنید
3. بررسی کنید که افزونه در پاپ‌آپ فعال باشد
4. افزونه را غیرفعال و دوباره فعال کنید

## License / مجوز

This project is open source and available under the MIT License.

این پروژه متن‌باز است و تحت مجوز MIT در دسترس است. 