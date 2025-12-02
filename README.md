# 📰 Read Up News

<div align="center">

![Read Up News](public/vite1.png)

**موقع إخباري شامل يقدم آخر الأخبار العاجلة من مصر والعالم**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[العربية](#العربية) | [English](#english)

</div>

---

## العربية

### 📋 نظرة عامة

**Read Up News** هو موقع إخباري حديث وشامل يقدم آخر الأخبار العاجلة من مصر والعالم في مختلف المجالات:

- 🏠 أخبار مصر
- 💻 التكنولوجيا
- ⚽ الرياضة
- 💼 الأعمال
- 🎬 الترفيه
- 🏥 الصحة
- 🔬 العلوم

### ✨ المميزات الرئيسية

#### 🎨 التصميم

- ✅ تصميم عصري بثيم داكن احترافي
- ✅ واجهة مستخدم سلسة وجذابة
- ✅ رسوم متحركة ناعمة
- ✅ تصميم متجاوب (موبايل، تابلت، ديسكتوب)

#### 🌍 دعم اللغات

- ✅ دعم كامل للغة العربية مع RTL
- ✅ دعم اللغة الإنجليزية
- ✅ تبديل سلس بين اللغات

#### 📱 PWA (Progressive Web App)

- ✅ قابل للتثبيت كتطبيق موبايل
- ✅ يعمل بدون إنترنت (Offline Support)
- ✅ تحديثات تلقائية
- ✅ إشعارات التثبيت

#### 🔍 SEO محسّن

- ✅ Meta tags شاملة
- ✅ Open Graph (Facebook, LinkedIn)
- ✅ Twitter Cards
- ✅ Structured Data (JSON-LD)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ تحديث ديناميكي للـ meta tags

#### 🚀 الأداء

- ✅ تحميل سريع
- ✅ Lazy Loading للصور
- ✅ Caching ذكي
- ✅ Compression (Gzip)
- ✅ Browser Caching

#### 📰 المحتوى

- ✅ أخبار من NewsData.io API
- ✅ تصنيف حسب الفئات
- ✅ بحث في الأخبار
- ✅ تحميل المزيد (Pagination)
- ✅ شريط الأخبار العاجلة
- ✅ صفحات المقالات الكاملة

### 🛠️ التقنيات المستخدمة

```
Frontend:
├── React 19.2.0
├── Vite 7.2.4
├── Vanilla CSS
└── Lucide React (Icons)

PWA:
├── vite-plugin-pwa
└── Workbox

API:
└── NewsData.io

Tools:
├── ESLint
├── Git
└── npm
```

### 📦 التثبيت والتشغيل

#### المتطلبات

- Node.js (v18 أو أحدث)
- npm أو yarn

#### خطوات التثبيت

1. **استنساخ المشروع**

```bash
git clone https://github.com/minasamir1401/Read-Up-News.git
cd Read-Up-News
```

2. **تثبيت الحزم**

```bash
npm install
```

3. **إعداد المتغيرات البيئية**

```bash
# انسخ ملف .env.example إلى .env
cp .env.example .env

# أضف API key الخاص بك من NewsData.io
# VITE_NEWS_API_KEY=your_api_key_here
```

4. **تشغيل المشروع**

```bash
npm run dev
```

5. **فتح المتصفح**

```
http://localhost:5173
```

### 🏗️ البناء للإنتاج

```bash
# بناء المشروع
npm run build

# معاينة البناء
npm run preview
```

### 📁 هيكل المشروع

```
read-up-news/
├── public/
│   ├── robots.txt              # ملف robots لمحركات البحث
│   ├── sitemap.xml             # خريطة الموقع
│   ├── og-image.jpg            # صورة Open Graph
│   ├── twitter-image.jpg       # صورة Twitter Card
│   ├── browserconfig.xml       # إعدادات Microsoft
│   └── .htaccess              # إعدادات Apache
├── src/
│   ├── components/
│   │   ├── SEO.jsx            # مكون SEO الديناميكي
│   │   ├── HeaderNav.jsx      # شريط التنقل
│   │   ├── HomePage.jsx       # الصفحة الرئيسية
│   │   ├── ArticlePage.jsx    # صفحة المقال
│   │   ├── BreakingNewsTicker.jsx  # شريط الأخبار
│   │   └── PWAInstallPrompt.jsx    # مطالبة التثبيت
│   ├── i18n/
│   │   └── translations.js    # ملف الترجمات
│   ├── utils/
│   │   └── rssFeedParser.js   # معالج API
│   ├── App.jsx                # المكون الرئيسي
│   ├── App.css                # أنماط التطبيق
│   ├── index.css              # الأنماط العامة
│   └── main.jsx               # نقطة الدخول
├── index.html                 # HTML الرئيسي
├── vite.config.js            # إعدادات Vite
├── package.json              # معلومات المشروع
├── .gitignore               # ملفات Git المستبعدة
├── .env.example             # مثال للمتغيرات البيئية
├── README.md                # هذا الملف
├── DEVELOPER.md             # معلومات المطور
├── SEO_GUIDE.md            # دليل SEO
└── SEO_CHECKLIST.md        # قائمة تحقق SEO
```

### 🔑 الحصول على API Key

1. اذهب إلى [NewsData.io](https://newsdata.io/)
2. سجل حساب مجاني
3. احصل على API key
4. أضفه في ملف `.env`

### 🎯 الميزات القادمة

- [ ] نظام التعليقات
- [ ] حفظ المقالات المفضلة
- [ ] مشاركة المقالات
- [ ] إشعارات الأخبار العاجلة
- [ ] وضع القراءة
- [ ] تخصيص الفئات المفضلة

### 👨‍💻 المطور

**الاسم:** Mina Samir  
**الدور:** Front End Developer  
**التخصص:** Modern Web Applications

### 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

### 🙏 شكر وتقدير

- [NewsData.io](https://newsdata.io/) - API الأخبار
- [Unsplash](https://unsplash.com/) - الصور
- [Lucide](https://lucide.dev/) - الأيقونات
- [React](https://reactjs.org/) - المكتبة الأساسية
- [Vite](https://vitejs.dev/) - أداة البناء

---

## English

### 📋 Overview

**Read Up News** is a modern and comprehensive news website that provides the latest breaking news from Egypt and the world in various fields:

- 🏠 Egypt News
- 💻 Technology
- ⚽ Sports
- 💼 Business
- 🎬 Entertainment
- 🏥 Health
- 🔬 Science

### ✨ Key Features

#### 🎨 Design

- ✅ Modern design with professional dark theme
- ✅ Smooth and attractive user interface
- ✅ Smooth animations
- ✅ Responsive design (mobile, tablet, desktop)

#### 🌍 Language Support

- ✅ Full Arabic support with RTL
- ✅ English support
- ✅ Smooth language switching

#### 📱 PWA (Progressive Web App)

- ✅ Installable as mobile app
- ✅ Works offline
- ✅ Auto updates
- ✅ Install notifications

#### 🔍 SEO Optimized

- ✅ Comprehensive meta tags
- ✅ Open Graph (Facebook, LinkedIn)
- ✅ Twitter Cards
- ✅ Structured Data (JSON-LD)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Dynamic meta tags updates

#### 🚀 Performance

- ✅ Fast loading
- ✅ Image lazy loading
- ✅ Smart caching
- ✅ Gzip compression
- ✅ Browser caching

### 🛠️ Technologies Used

- **Frontend:** React 19.2.0, Vite 7.2.4, Vanilla CSS
- **PWA:** vite-plugin-pwa, Workbox
- **API:** NewsData.io
- **Tools:** ESLint, Git, npm

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/minasamir1401/Read-Up-News.git

# Navigate to project
cd Read-Up-News

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Add your NewsData.io API key to .env

# Run development server
npm run dev

# Build for production
npm run build
```

### 👨‍💻 Developer

**Name:** Mina Samir  
**Role:** Front End Developer  
**Specialization:** Modern Web Applications

### 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Built with ❤️ by Mina Samir**

© 2025 Read Up News. All rights reserved.

</div>
