# دليل النشر - Quran Web App

## 📋 متطلبات النشر

- ✅ جميع الملفات جاهزة
- ✅ لا توجد أخطاء في الكود
- ✅ التطبيق يعمل كـ SPA كامل
- ✅ التوافق مع جميع المتصفحات الحديثة

## 🚀 طرق النشر

### 1. Netlify (الطريقة الموصى بها)

#### الطريقة الأولى: Drag & Drop
1. افتح [Netlify](https://app.netlify.com)
2. سجّل دخول أو أنشئ حساب جديد
3. اسحب المجلد الكامل للمشروع إلى Netlify Drop Zone
4. انتظر حتى ينتهي الرفع والنشر
5. ستحصل على رابط مثل: `https://your-app.netlify.app`

#### الطريقة الثانية: Git Integration
1. ارفع المشروع إلى GitHub/GitLab/Bitbucket
2. اربط Netlify مع الـ Repository
3. Netlify سيكتشف الإعدادات تلقائياً من `netlify.toml`
4. سيتم النشر تلقائياً مع كل push

#### الإعدادات المهمة في Netlify
```
Build command: (leave empty)
Publish directory: .
```

### 2. Vercel

1. افتح [Vercel](https://vercel.com)
2. سجّل دخول بحساب GitHub
3. Import المشروع
4. اختر:
   - Framework Preset: `Other`
   - Root Directory: `./`
   - Build Command: (leave empty)
   - Output Directory: `./`
5. Deploy

### 3. GitHub Pages

1. ارفع المشروع إلى GitHub Repository
2. اذهب إلى Settings > Pages
3. اختر Branch: `main` أو `master`
4. اختر المجلد: `/ (root)`
5. Save
6. ستحصل على رابط: `https://username.github.io/repo-name`

**ملاحظة**: قد تحتاج إلى تعديل الروابط في الكود إذا كان المشروع في subfolder.

### 4. Firebase Hosting

```bash
# تثبيت Firebase CLI
npm install -g firebase-tools

# تسجيل الدخول
firebase login

# تهيئة المشروع
firebase init hosting

# النشر
firebase deploy
```

اختر:
- Public directory: `.` (root)
- Configure as SPA: `Yes`
- File index.html already exists: `No`

### 5. استضافة خاصة (cPanel / FTP)

1. اضغط على جميع ملفات المشروع في ZIP
2. ارفعها عبر FTP أو cPanel File Manager
3. فك الضغط في المجلد العام (public_html أو www)
4. تأكد من أن .htaccess يحتوي على:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🔧 إعدادات ما بعد النشر

### 1. Domain Name (اختياري)
- يمكنك ربط دومين مخصص من إعدادات الاستضافة
- مثال: `quran.mydomain.com`

### 2. SSL Certificate
- معظم الاستضافات الحديثة توفر SSL مجاني (Let's Encrypt)
- تأكد من تفعيله لأمان أفضل

### 3. Analytics (اختياري)
أضف Google Analytics في `<head>` من `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

### 4. PWA (Progressive Web App) - اختياري

لتحويل التطبيق إلى PWA:

1. أنشئ ملف `manifest.json`:
```json
{
  "name": "القرآن الكريم",
  "short_name": "القرآن",
  "description": "منصة القرآن الكريم - ابدأ يومك بالقرآن",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#065f46",
  "theme_color": "#065f46",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

2. أضف في `<head>` من `index.html`:
```html
<link rel="manifest" href="/manifest.json">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

3. أنشئ Service Worker (sw.js) للعمل بدون اتصال

## ✅ التحقق من النشر

بعد النشر، تحقق من:

- [ ] الصفحة الرئيسية تظهر بشكل صحيح
- [ ] جميع الروابط تعمل
- [ ] المشغل الصوتي يعمل
- [ ] أوقات الصلاة تظهر
- [ ] Dark Mode يعمل
- [ ] التصميم Responsive على الموبايل
- [ ] لا توجد أخطاء في Console
- [ ] الصوتيات تشتغل بدون مشاكل

## 🐛 حل المشاكل الشائعة

### المشكلة: الصفحة تظهر فارغة
**الحل**: 
- افتح Console (F12) وشاهد الأخطاء
- تأكد من أن جميع ملفات JS محملة بشكل صحيح
- تحقق من أن `.htaccess` أو `_redirects` موجود

### المشكلة: الروابط لا تعمل (404)
**الحل**:
- تأكد من وجود ملف `_redirects` (Netlify)
- أو `.htaccess` (استضافة عادية)
- أو تفعيل SPA mode في الاستضافة

### المشكلة: الصوت لا يشتغل
**الحل**:
- تأكد من اتصال الإنترنت
- بعض المتصفحات تمنع Auto-play
- تحقق من API: `https://quran.yousefheiba.com/api`

### المشكلة: الوضع المظلم لا يعمل
**الحل**:
- امسح Cache المتصفح
- تحقق من LocalStorage
- افتح في نافذة Incognito للاختبار

## 📊 مراقبة الأداء

بعد النشر، راقب:

1. **Loading Time**: يجب أن تكون أقل من 3 ثواني
2. **Mobile Performance**: اختبر على أجهزة مختلفة
3. **API Response Time**: راقب سرعة استجابة API
4. **Error Rate**: تابع الأخطاء في Console

استخدم أدوات مثل:
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse (في Chrome DevTools)

## 🔄 التحديثات المستقبلية

لتحديث التطبيق:

### Netlify/Vercel (Git Integration)
```bash
git add .
git commit -m "Update: وصف التحديث"
git push origin main
```
سيتم النشر تلقائياً.

### Netlify (Drag & Drop)
- اسحب المجلد المحدث مرة أخرى

### FTP/cPanel
- استبدل الملفات المحدثة فقط

## 🎯 نصائح للأداء الأفضل

1. **CDN**: استخدم Cloudflare أو CDN مشابه
2. **Caching**: فعّل Browser Caching
3. **Compression**: فعّل Gzip/Brotli
4. **Images**: استخدم صور محسّنة (WebP إن أمكن)
5. **Monitoring**: استخدم Sentry أو خدمة مشابهة لتتبع الأخطاء

## 📞 الدعم

إذا واجهت مشاكل:
1. افتح Issue على GitHub
2. تحقق من Console للأخطاء
3. جرّب في متصفح مختلف
4. امسح Cache وأعد المحاولة

---

**نصيحة أخيرة**: اختبر التطبيق بشكل كامل على بيئة Staging قبل النشر النهائي!

✨ **التطبيق جاهز للنشر الآن!** ✨
