# اختار مشروعك — نسخة HTML / CSS / JavaScript

موقع صفحة واحدة (landing page) عربي RTL، مبني بـ HTML و CSS و JavaScript بس — من غير React ولا أي build step.

## الملفات

```
index.html        الصفحة
styles.css        كل التنسيقات (design tokens في أعلى الملف)
app.js            اختيار المشروع + النموذج + قائمة الموبايل
assets/favicon.svg     أيقونة الموقع
assets/favicon-32.png  أيقونة احتياطية
assets/icon-180.png    أيقونة شاشة الآيفون
assets/og-image.png    صورة معاينة الرابط (1200×630)
```

## تشغيله محليًا

افتح `index.html` بدبل كليك. مش محتاج سيرفر.

## النشر على GitHub Pages

1. اعمل ريبو جديد على GitHub وارفع محتويات المجلد كلها في الروت (مش جوّه فولدر).
2. من الريبو: **Settings → Pages**.
3. عند **Source** اختار `Deploy from a branch`، والبرانش `main`، والفولدر `/ (root)`. اضغط Save.
4. استنى دقيقة، والصفحة هتبقى على `https://<username>.github.io/<repo>/`.

كل المسارات نسبية (`styles.css`، `assets/...`)، فالموقع يشتغل من أي subpath زي ما هو.

## صورة معاينة الرابط (og)

النسخة المنشورة على GitHub Pages مضبوطة خلاص على اللينك النهائي:

- `og:url` = `https://aboud-11.github.io/codepick/`
- `og:image` و `twitter:image` = `https://aboud-11.github.io/codepick/assets/og-image.png`

لو نقلت المشروع لدومين تاني أو غيّرت اسم الريبو، غيّر التلاتة دول في `index.html` لنفس اللينك الجديد.

## النموذج بيشتغل إزاي

الزائر يختار مشروع من الكروت، يكتب بريده، ويضغط **أرسل اختياري**. الصفحة بتفتح برنامج البريد على جهازه برسالة جاهزة (mailto) فيها المشروع وبريده، والمستقبِل هو `abboudhanafi350@gmail.com`.

يعني الرسالة بتتجهّز في برنامج بريد الزائر وهو اللي يبعتها. مفيش سيرفر ولا API.

لو عايز الطلبات توصلك تلقائي من غير ما الزائر يفتح برنامج بريده، اربط النموذج بخدمة زي Formspree أو Google Forms — التعديل كله في دالة `form.addEventListener('submit', ...)` جوه `app.js`.

## تغيير البريد المستقبِل

موجود في 3 أماكن:
- `app.js` → `var CONTACT_EMAIL = '...'`
- `index.html` → رابط `#mail-fallback` جوه حالة النجاح
- `index.html` → رابط "راسلني" في الفوتر

## تعديل الألوان

كل الألوان في `:root` أول `styles.css`: `--ink`، `--cyan`، `--mint`، `--violet`، `--muted`، إلخ. ألوان الكروت الأربعة inline على كل `<article class="project-card">` في المتغيرين `--card-accent` و `--card-accent-soft`.

## المتصفحات

حديثة بس (Chrome, Safari, Firefox, Edge). فيه `backdrop-filter` و `mask-image` — لو المتصفح قديم، التأثير بيتشال والشكل بيفضل سليم.

## ملاحظة

الملفات دي مكتوبة بإيد من الصفر بنفس تصميم الموقع الأصلي، ومن غير أي سكربتات أو شارات من منصة Manus.
