import React, { useState, useEffect } from "react";
import HeaderNav from "./components/HeaderNav";
import BreakingNewsTicker from "./components/BreakingNewsTicker";
import HomePage from "./components/HomePage";
import ArticlePage from "./components/ArticlePage";
import PWAInstallPrompt from "./components/PWAInstallPrompt";
import SEO from "./components/SEO";
import { getTranslation } from "./i18n/translations";
import { fetchNewsData, searchNews } from "./utils/rssFeedParser";
import "./index.css";
import "./App.css";

// Mock Data for fallback
const MOCK_NEWS_DATA = [
  {
    id: 1,
    title: "قمة عالمية تصل إلى اتفاق تاريخي بشأن العمل المناخي",
    summary:
      "وافق قادة العالم بالإجماع على مجموعة جديدة من الأهداف الطموحة لخفض انبعاثات الكربون بنسبة 50٪ خلال العقد المقبل.",
    content: `
      <p>وافق قادة العالم بالإجماع على مجموعة جديدة من الأهداف الطموحة لخفض انبعاثات الكربون بنسبة 50٪ خلال العقد المقبل. جاء هذا الاتفاق التاريخي بعد أسبوعين من المفاوضات المكثفة في القمة العالمية للمناخ.</p>
      <p>وتشمل الاتفاقية التزامات ملزمة قانونًا للدول الصناعية الكبرى بتقديم دعم مالي للدول النامية لمساعدتها في التحول إلى الطاقة النظيفة. وأكد الأمين العام للأمم المتحدة أن هذا الاتفاق يمثل "نقطة تحول" في المعركة ضد تغير المناخ.</p>
      <p>ومن المتوقع أن تبدأ الدول في تنفيذ خططها الوطنية الجديدة بحلول العام المقبل، مع مراجعة دورية للتقدم المحرز كل خمس سنوات. وقد رحب نشطاء البيئة بالاتفاق، لكنهم حذروا من أن العبرة ستكون في التنفيذ الفعلي للوعود.</p>
    `,
    imageUrl:
      "https://images.unsplash.com/photo-1621274790572-7c32596bc67f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "عملاق التكنولوجيا يكشف عن معالج كمي ثوري",
    summary:
      "يعد المعالج الجديد Q-Core بحل المشكلات المعقدة في ثوانٍ والتي قد تستغرق أجهزة الكمبيوتر العملاقة التقليدية آلاف السنين.",
    content: `
      <p>كشفت شركة التكنولوجيا العملاقة اليوم عن معالجها الكمي الجديد "Q-Core"، الذي يعد بقفزة نوعية في قدرات الحوسبة. المعالج الجديد يعتمد على تقنية الكيوبتات فائقة التوصيل، مما يسمح له بإجراء عمليات حسابية معقدة بسرعة غير مسبوقة.</p>
      <p>وقال الرئيس التنفيذي للشركة في مؤتمر صحفي: "نحن اليوم نفتح بابًا جديدًا للمستقبل. Q-Core ليس مجرد شريحة أسرع، بل هو أداة ستمكننا من اكتشاف أدوية جديدة، وتصميم مواد متطورة، وفهم الكون بشكل أعمق."</p>
      <p>ويتوقع الخبراء أن يكون لهذا الابتكار تأثيرات واسعة النطاق على مجالات متعددة، من التشفير والأمن السيبراني إلى الذكاء الاصطناعي والبحث العلمي.</p>
    `,
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
  },
];

// Categories configuration
const CATEGORIES = [
  { id: "general", label: "allCategories" },
  { id: "egypt", label: "home" },
  { id: "technology", label: "technology" },
  { id: "sports", label: "sports" },
  { id: "business", label: "business" },
  { id: "entertainment", label: "entertainment" },
  { id: "health", label: "health" },
  { id: "science", label: "science" },
];

function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [currentView, setCurrentView] = useState("home");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [language, setLanguage] = useState("ar"); // Default to Arabic for Egyptian news
  const [selectedCategory, setSelectedCategory] = useState("egypt");
  const [nextPage, setNextPage] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [allArticles, setAllArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Translation helper
  const t = (key) => getTranslation(language, key);

  // Fetch news data from NewsData.io API
  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      setIsError(false);
      setNextPage(null);

      try {
        let result;

        if (searchQuery) {
          console.log(
            `Searching news for: ${searchQuery}, language: ${language}`
          );
          result = await searchNews(searchQuery, language);
        } else {
          console.log(
            `Fetching news for category: ${selectedCategory}, language: ${language}`
          );
          result = await fetchNewsData(selectedCategory, language);
        }

        console.log("Fetched articles:", result.articles.length);

        if (result.articles.length === 0) {
          throw new Error("No articles found");
        }

        setAllArticles(result.articles);
        setArticles(result.articles);
        setNextPage(result.nextPage);
      } catch (error) {
        console.error("Failed to fetch news:", error);
        setIsError(true);
        setAllArticles(MOCK_NEWS_DATA);
        setArticles(MOCK_NEWS_DATA);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNews();
  }, [selectedCategory, language, searchQuery]);

  const handleLoadMore = async () => {
    if (!nextPage || isLoadingMore) return;

    setIsLoadingMore(true);
    try {
      let result;
      if (searchQuery) {
        result = await searchNews(searchQuery, language, nextPage);
      } else {
        result = await fetchNewsData(selectedCategory, language, nextPage);
      }

      if (result.articles.length > 0) {
        setAllArticles((prev) => [...prev, ...result.articles]);
        setArticles((prev) => [...prev, ...result.articles]);
        setNextPage(result.nextPage);
      }
    } catch (error) {
      console.error("Failed to load more news:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setCurrentView("article");
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedArticle(null);
    setCurrentView("home");
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery(""); // Clear search when changing category
    setNextPage(null);
    setCurrentView("home");
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentView("home");
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setNextPage(null);
    // Update document direction for RTL support
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLanguage;
  };

  // Extract headlines for the ticker
  const headlines = allArticles.slice(0, 5).map((a) => a.title);
  const hasMore = !!nextPage;

  // SEO data based on current view
  const getSEOData = () => {
    const baseUrl = "https://readup.news";

    if (currentView === "article" && selectedArticle) {
      return {
        title: `${selectedArticle.title} | Read Up`,
        description:
          selectedArticle.summary ||
          selectedArticle.description ||
          t("siteDescription"),
        keywords: `${selectedArticle.title}, أخبار, ${t(
          selectedCategory
        )}, Read Up`,
        image: selectedArticle.imageUrl || `${baseUrl}/og-image.jpg`,
        url: `${baseUrl}/?article=${selectedArticle.id}`,
        type: "article",
        article: selectedArticle,
      };
    }

    // Homepage or category view
    const categoryName =
      CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
      "allCategories";
    return {
      title: searchQuery
        ? `${t("searchResults")}: ${searchQuery} | Read Up`
        : `${t(categoryName)} - Read Up | ${t("siteTagline")}`,
      description: searchQuery
        ? `${t("searchResults")} "${searchQuery}" - ${t("siteDescription")}`
        : `${t("siteDescription")} - ${t(categoryName)}`,
      keywords: `أخبار مصر, أخبار عاجلة, ${t(
        categoryName
      )}, أخبار التكنولوجيا, أخبار الرياضة, Egypt news, breaking news`,
      image: `${baseUrl}/og-image.jpg`,
      url: searchQuery
        ? `${baseUrl}/?search=${encodeURIComponent(searchQuery)}`
        : `${baseUrl}/?category=${selectedCategory}`,
      type: "website",
    };
  };

  const seoData = getSEOData();

  return (
    <div className="app">
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        image={seoData.image}
        url={seoData.url}
        type={seoData.type}
        article={seoData.article}
        language={language}
      />
      <HeaderNav
        language={language}
        onLanguageChange={handleLanguageChange}
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
        t={t}
      />

      {!isLoading && !isError && headlines.length > 0 && (
        <BreakingNewsTicker headlines={headlines} t={t} />
      )}

      {isLoading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>{t("loading")}</p>
        </div>
      )}

      {isError && !isLoading && (
        <div className="error-state">
          <p>{t("errorLoading")}</p>
          <button onClick={() => window.location.reload()}>{t("retry")}</button>
        </div>
      )}

      {!isLoading && (
        <>
          {currentView === "home" ? (
            <HomePage
              articles={articles}
              onArticleClick={handleArticleClick}
              onLoadMore={handleLoadMore}
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
              t={t}
            />
          ) : (
            <ArticlePage
              article={selectedArticle}
              onBack={handleBackToHome}
              t={t}
            />
          )}
        </>
      )}

      <PWAInstallPrompt />
      <ScrollToTop />
    </div>
  );
}

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      className="scroll-to-top"
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
};

export default App;
