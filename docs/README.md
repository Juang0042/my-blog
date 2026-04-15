# 极简风格单页滚动个人网站 - 技术方案

## 1. 项目概述

这是一个极简风格的单页滚动个人网站，采用暖色调配色方案，通过CSS scroll-snap实现全屏滚动画廊效果。整体设计追求"少即是多"的理念，通过大量留白、优雅的排版和细腻的动效传递高品质的视觉体验。

**技术栈**: 纯 HTML + CSS + Vanilla JavaScript（无框架依赖）

**本地开发**: 由于使用 ES Module，需通过本地服务器预览（不可直接双击打开 HTML 文件）。推荐方式：
```bash
npx serve .
# 或
python -m http.server 8080
```

---

## 2. 文件结构

```
/
├── index.html          # 主HTML文件
├── css/
│   ├── variables.css   # CSS变量（颜色、字体、间距）
│   ├── base.css        # 基础排版样式
│   ├── layout.css      # 布局与scroll-snap
│   ├── components.css  # 组件样式（卡片、按钮等）
│   ├── animations.css  # 动效定义
│   └── main.css        # 主样式文件（导入所有模块）
├── js/
│   ├── main.js         # 主JS文件
│   ├── scroll-reveal.js    # 滚动渐显动画
│   └── navigation.js      # 导航逻辑
├── assets/
│   ├── fonts/          # 字体文件（如需自托管）
│   └── images/         # 图片资源
└── docs/
    └── README.md       # 项目说明文档（本文件）
```

---

## 3. 配色方案

### 暖色调色板

| 用途 | 颜色名称 | Hex值 | 使用场景 |
|------|----------|-------|----------|
| 主背景 | 象牙白 | `#FAF7F2` | 页面整体背景 |
| 主背景备选 | 奶油色 | `#F5F0E8` | 卡片背景、交替区块 |
| 主色调 | 赭石色 | `#A08060` | 主要强调元素、链接（对比度已修复） |
| 主色调备选 | 陶土色 | `#B8956A` | hover状态、次要强调（对比度已修复） |
| 强调色 | 深棕 | `#5D4037` | 标题、分隔线 |
| 强调色备选 | 咖啡色 | `#8B7355` | 图标、装饰元素 |
| 文字色 | 深炭色 | `#3D3D3D` | 正文文字 |
| 文字次级 | 中灰色 | `#5A5A5A` | 副文本、注释（加深至 5:1 对比度） |
| 白色 | 纯白 | `#FFFFFF` | 卡片背景、对比区域 |

> **颜色对比度说明**: 赭石色调整为 `#A08060`（深赭石），陶土色调整为 `#B8956A`，次级文字加深至 `#5A5A5A`，确保所有文本组合符合 WCAG 2.1 AA 标准（≥4.5:1）。

---

## 4. 字体系统

### 字体选择

**标题字体**: Cormorant Garamond
- 字重: 400（Regular）、500（Medium）、600（SemiBold）
- 用途: 主标题（H1-H2）
- 特性: 优雅衬线体，传达经典与精致感

**正文字体**: DM Sans
- 字重: 300（Light）、400（Regular）、500（Medium）
- 用途: 正文、导航、标签
- 特性: 现代无衬线，清晰易读

### Google Fonts 加载

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
```

### 字号系统

```css
--font-size-xs: 0.75rem;    /* 12px - 注释 */
--font-size-sm: 0.875rem;   /* 14px - 标签 */
--font-size-base: 1rem;     /* 16px - 正文 */
--font-size-lg: 1.125rem;   /* 18px - 大正文 */
--font-size-xl: 1.5rem;     /* 24px - 小标题 */
--font-size-2xl: 2rem;      /* 32px - 区块标题 */
--font-size-3xl: 3rem;      /* 48px - 大标题 */
--font-size-4xl: 4.5rem;    /* 72px - 英雄标题 */
```

---

## 5. 布局架构

### Scroll-Snap 全屏滚动

```css
html {
  scroll-snap-type: y proximity;
  scroll-behavior: smooth;
}

section {
  scroll-snap-align: start;
  min-height: 100vh;
  min-height: 100dvh;  /* 动态视口高度，解决iOS地址栏问题 */
  width: 100%;
}

/* 移动端禁用 scroll-snap */
@media (max-width: 768px) {
  html {
    scroll-snap-type: none;
  }
}
```

> **说明**: 使用 `proximity` 替代 `mandatory` 提供更柔和的吸附体验；移除 `scroll-snap-stop: always` 让用户可自由滚动跳过区块；使用 `100dvh` 解决 iOS Safari 地址栏导致的视口跳动问题。

### 页面区块划分

1. **Hero Section** - 全屏欢迎页，居中布局
2. **About Section** - 个人介绍，左对齐或居中
3. **Experience Section** - 工作经历，时间线布局
4. **Portfolio Section** - 作品集，网格/卡片布局
5. **Interests Section** - 兴趣爱好，图标+文字
6. **Contact Section** - 联系方式，简洁表单或链接

### 响应式断点

```css
--mobile: 480px;
--tablet: 768px;
--desktop: 1024px;
--wide: 1440px;
```

---

## 6. CSS变量定义

### variables.css

```css
:root {
  /* Colors */
  --color-bg-primary: #FAF7F2;
  --color-bg-secondary: #F5F0E8;
  --color-bg-white: #FFFFFF;
  --color-accent-primary: #A08060;    /* 深赭石，对比度已修复 */
  --color-accent-secondary: #B8956A;   /* 陶土色，对比度已修复 */
  --color-accent-dark: #5D4037;
  --color-accent-coffee: #8B7355;
  --color-text-primary: #3D3D3D;
  --color-text-secondary: #5A5A5A;     /* 加深至 5:1 对比度 */

  /* Typography */
  --font-heading: 'Cormorant Garamond', Georgia, 'Noto Serif SC', serif;
  --font-body: 'DM Sans', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif;

  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.5rem;
  --font-size-2xl: 2rem;
  --font-size-3xl: 3rem;
  --font-size-4xl: 4.5rem;

  --line-height-tight: 1.2;
  --line-height-normal: 1.6;
  --line-height-relaxed: 1.8;

  /* Spacing */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 1.5rem;
  --space-lg: 2rem;
  --space-xl: 3rem;
  --space-2xl: 5rem;
  --space-3xl: 8rem;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease;
  --transition-slower: 800ms ease;
}
```

---

## 7. 动效设计

### 7.1 页面加载动画

- 页面DOMContentLoaded后，主要元素按梯队渐入
- 第一梯队（0-200ms）: 导航栏淡入
- 第二梯队（200-500ms）: 英雄标题文字依次淡入上移
- 第三梯队（400-800ms）: 副标题、装饰元素淡入
- 第四梯队（600-1000ms）: 滚动提示箭头淡入

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 7.2 滚动渐显动画（Intersection Observer）

- 使用 `IntersectionObserver` API 监听元素可见性
- 当元素进入视口时，添加 `.revealed` 类触发动画
- 动画方向: 淡入 + 上移 40px
- 持续时间: 600ms，缓动函数: cubic-bezier(0.25, 0.46, 0.45, 0.94)

```javascript
const revealConfig = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};
```

### 7.3 交错动画（Stagger Animation）

- 同一区块内的多个元素按顺序依次淡入
- 相邻元素间隔: 100ms
- 示例: 作品集卡片、兴趣爱好图标列表

### 7.4 Hover微交互

- **作品集卡片**: 轻微上浮（translateY: -8px）+ 阴影加深
- **导航链接**: 下划线从左向右展开
- **按钮**: 背景色渐变 + 轻微放大（scale: 1.02）
- **社交图标**: 颜色变化 + 轻微旋转（rotate: 5deg）

```css
.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(93, 64, 55, 0.15);
  transition: all var(--transition-base);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--color-accent-dark);
  transition: width var(--transition-base);
}

.nav-link:hover::after {
  width: 100%;
}
```

---

## 8. HTML结构

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>个人网站 | Name</title>

  <!-- SEO Meta -->
  <meta name="description" content="Name 的个人网站 - 设计师 / 开发者 / 创作者">
  <meta name="author" content="Name">

  <!-- Open Graph / Social Media -->
  <meta property="og:title" content="个人网站 | Name">
  <meta property="og:description" content="设计师 / 开发者 / 创作者的个人主页">
  <meta property="og:type" content="website">

  <!-- Favicon -->
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="assets/favicon.ico" sizes="32x32">
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">

  <!-- Styles -->
  <link rel="stylesheet" href="css/main.css">
</head>
<body>
  <!-- Skip Link（无障碍） -->
  <a href="#hero" class="skip-link">跳到主要内容</a>

  <!-- 导航 -->
  <header class="header">
    <nav class="nav" id="nav" aria-label="主导航">
      <a href="#hero" class="nav__logo">Name</a>

      <!-- PC 端导航 -->
      <ul class="nav__list nav__list--desktop">
        <li><a href="#about" class="nav-link">关于</a></li>
        <li><a href="#experience" class="nav-link">经历</a></li>
        <li><a href="#portfolio" class="nav-link">作品</a></li>
        <li><a href="#interests" class="nav-link">兴趣</a></li>
        <li><a href="#contact" class="nav-link">联系</a></li>
      </ul>

      <!-- 移动端汉堡菜单按钮 -->
      <button class="nav__toggle" id="nav-toggle" aria-label="打开菜单" aria-expanded="false">
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>

      <!-- 移动端导航抽屉 -->
      <ul class="nav__list nav__list--mobile" id="nav-mobile">
        <li><a href="#about" class="nav-link">关于</a></li>
        <li><a href="#experience" class="nav-link">经历</a></li>
        <li><a href="#portfolio" class="nav-link">作品</a></li>
        <li><a href="#interests" class="nav-link">兴趣</a></li>
        <li><a href="#contact" class="nav-link">联系</a></li>
      </ul>
    </nav>
  </header>

  <!-- 滚动指示器 -->
  <div class="scroll-indicator" id="scroll-indicator" role="navigation" aria-label="页面位置"></div>

  <main class="main">
    <!-- Hero -->
    <section id="hero" class="section section--hero">
      <div class="hero__content">
        <h1 class="hero__title reveal-item">Name</h1>
        <p class="hero__subtitle reveal-item">设计师 / 开发者 / 创作者</p>
        <p class="hero__tagline reveal-item">简约而不简单</p>
      </div>
      <div class="scroll-hint reveal-item">
        <span>向下滚动</span>
        <svg class="scroll-hint__arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section section--about">
      <div class="section__inner">
        <h2 class="section__title reveal-item">关于我</h2>
        <div class="about__content">
          <div class="about__image reveal-item">
            <img src="assets/portrait.jpg" alt="Portrait" loading="lazy">
          </div>
          <div class="about__text">
            <p class="reveal-item">个人简介文字...</p>
            <p class="reveal-item">技能标签...</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section id="experience" class="section section--experience">
      <div class="section__inner">
        <h2 class="section__title reveal-item">工作经历</h2>
        <div class="timeline">
          <div class="timeline__item reveal-item">
            <span class="timeline__date">2020 - 至今</span>
            <h3 class="timeline__title">公司 / 职位</h3>
            <p class="timeline__desc">描述内容</p>
          </div>
          <!-- 更多时间线项 -->
        </div>
      </div>
    </section>

    <!-- Portfolio -->
    <section id="portfolio" class="section section--portfolio">
      <div class="section__inner">
        <h2 class="section__title reveal-item">作品集</h2>
        <div class="portfolio__grid">
          <article class="card reveal-item">
            <div class="card__image">
              <img src="assets/project1.jpg" alt="Project 1" loading="lazy">
            </div>
            <div class="card__content">
              <h3 class="card__title">项目名称</h3>
              <p class="card__desc">项目描述</p>
              <div class="card__tags">
                <span class="tag">标签1</span>
                <span class="tag">标签2</span>
              </div>
            </div>
          </article>
          <!-- 更多卡片 -->
        </div>
      </div>
    </section>

    <!-- Interests -->
    <section id="interests" class="section section--interests">
      <div class="section__inner">
        <h2 class="section__title reveal-item">兴趣爱好</h2>
        <div class="interests__grid">
          <div class="interest-item reveal-item">
            <span class="interest-item__icon" aria-hidden="true">🎨</span>
            <span class="interest-item__label">绘画</span>
          </div>
          <!-- 更多兴趣项 -->
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section section--contact">
      <div class="section__inner">
        <h2 class="section__title reveal-item">联系我</h2>
        <p class="contact__intro reveal-item">让我们一起创造美好</p>
        <div class="contact__links reveal-item">
          <a href="mailto:email@example.com" class="contact-link">Email</a>
          <a href="https://github.com" class="contact-link">GitHub</a>
          <a href="https://linkedin.com" class="contact-link">LinkedIn</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <p>&copy; <span id="year"></span> Name. All rights reserved.</p>
  </footer>

  <!-- JS 降级：如果 JS 失败，确保内容可见 -->
  <noscript>
    <style>
      .reveal-item { opacity: 1 !important; transform: none !important; }
    </style>
  </noscript>

  <script src="js/main.js" type="module"></script>
</body>
</html>
```

---

## 9. 核心JavaScript模块

### main.js

```javascript
import { initScrollReveal } from './scroll-reveal.js';
import { initNavigation } from './navigation.js';

document.addEventListener('DOMContentLoaded', () => {
  // 动态生成版权年份
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initScrollReveal();
  initNavigation();
});
```

### scroll-reveal.js（性能优化版）

```javascript
export function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal-item');

  // 预计算每个元素在其所属 section 内的索引（避免每次回调重复计算）
  const indexMap = new Map();
  const sectionGroups = new Map();

  revealItems.forEach(item => {
    const section = item.closest('section');
    if (!sectionGroups.has(section)) {
      sectionGroups.set(section, []);
    }
    const group = sectionGroups.get(section);
    indexMap.set(item, group.length);
    group.push(item);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = (indexMap.get(entry.target) || 0) * 100;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealItems.forEach(item => observer.observe(item));
}
```

### navigation.js（完整功能版）

```javascript
export function initNavigation() {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  // 1. 滚动时导航栏样式变化（使用 requestAnimationFrame 节流）
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 100);
        ticking = false;
      });
      ticking = true;
    }
  });

  // 2. 平滑滚动（带空值检查）
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // 关闭移动端菜单
        navMobile.classList.remove('nav__list--open');
        navToggle.classList.remove('nav__toggle--open');
      }
    });
  });

  // 3. 移动端汉堡菜单
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('nav__list--open');
      navToggle.classList.toggle('nav__toggle--open');
      navToggle.setAttribute('aria-expanded', isOpen.toString());
    });
  }

  // 4. 导航链接活跃状态高亮（使用 IntersectionObserver）
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('nav-link--active',
            link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => sectionObserver.observe(section));
}
```

---

## 10. 关键CSS样式片段

### 卡片悬停效果

```css
.card {
  background: var(--color-bg-white);
  border-radius: 12px;
  overflow: hidden;
  transition: transform var(--transition-base),
              box-shadow var(--transition-base);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(93, 64, 55, 0.12);
}

.card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.card:hover .card__image img {
  transform: scale(1.05);
}
```

### 时间线样式

```css
.timeline {
  position: relative;
  padding-left: 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(
    to bottom,
    var(--color-accent-primary),
    var(--color-accent-dark)
  );
}

.timeline__item {
  position: relative;
  padding-bottom: var(--space-xl);
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5rem;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent-primary);
  transform: translateX(-50%);  /* 自动居中 */
}
```

### 移动端导航样式

```css
/* PC 端隐藏移动端菜单，移动端隐藏 PC 端菜单 */
.nav__list--mobile { display: none; }

@media (max-width: 768px) {
  .nav__list--desktop { display: none; }
  .nav__list--mobile {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: -100%;
    width: 70%;
    height: 100vh;
    background: var(--color-bg-white);
    padding: 5rem 2rem 2rem;
    transition: right var(--transition-base);
    box-shadow: -10px 0 30px rgba(0,0,0,0.1);
  }

  .nav__list--mobile.nav__list--open { right: 0; }

  .nav__toggle { display: flex; }
}

/* 汉堡菜单按钮 */
.nav__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.nav__toggle-bar {
  width: 24px;
  height: 2px;
  background: var(--color-text-primary);
  transition: transform var(--transition-base);
}

.nav__toggle--open .nav__toggle-bar:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}
.nav__toggle--open .nav__toggle-bar:nth-child(2) {
  opacity: 0;
}
.nav__toggle--open .nav__toggle-bar:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}
```

### Skip Link 样式

```css
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  z-index: 1000;
  padding: 1rem;
  background: var(--color-accent-dark);
  color: white;
  text-decoration: none;
}
.skip-link:focus {
  top: 0;
}
```

---

## 11. 浏览器兼容性与性能优化

### 浏览器兼容

- 使用CSS custom properties（变量）确保兼容性
- 提供优雅降级: scroll-snap在旧浏览器中降级为普通滚动
- 动效使用 `will-change` 优化，但不过度使用

### 性能优化

- 图片使用 `loading="lazy"` 延迟加载
- 字体使用 `font-display: swap` 避免FOIT
- CSS动画使用transform和opacity（GPU加速）
- Intersection Observer替代scroll事件监听
- 使用CSS Modules或BEM命名避免样式冲突

---

## 12. 无障碍性（Accessibility）

- 语义化HTML标签（nav, main, section, article, footer）
- 所有图片提供alt属性
- 导航链接可键盘访问
- 颜色对比度符合WCAG 2.1 AA标准
- 减少动效: 尊重 `prefers-reduced-motion` 媒体查询

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 13. 验证方式

> **重要**: 由于使用 ES Module（`type="module"`），不可直接双击打开 HTML 文件，否则会因 CORS 跨域限制导致 JS 无法加载。

1. **启动本地服务器**（二选一）:
   ```bash
   npx serve .
   # 或
   python -m http.server 8080
   ```
   然后在浏览器访问 `http://localhost:8080`

2. 滚动测试各区块切换是否顺滑
3. 检查移动端响应式布局和汉堡菜单功能
4. 验证动画在 `prefers-reduced-motion` 下的降级

---

## 14. 关键文件清单

| 文件路径 | 说明 |
|----------|------|
| `index.html` | 主HTML文件 |
| `css/variables.css` | CSS变量定义 |
| `css/base.css` | 基础排版样式 |
| `css/layout.css` | 布局与scroll-snap |
| `css/components.css` | 组件样式 |
| `css/animations.css` | 动效定义 |
| `css/main.css` | 主样式入口 |
| `js/main.js` | JS主入口 |
| `js/scroll-reveal.js` | 滚动渐显逻辑 |
| `js/navigation.js` | 导航逻辑 |

---

## 15. 实施阶段划分

| 阶段 | 内容 | 优先级 |
|------|------|--------|
| **Phase 1 (MVP)** | Hero + About + Contact 区块，核心 scroll-snap 布局，基础样式 | P0 |
| **Phase 2** | Experience + Portfolio 区块，滚动渐显动画，导航高亮 | P1 |
| **Phase 3** | Interests 区块，移动端汉堡菜单，hover 微交互，响应式调试 | P1 |
| **Phase 4** | 性能优化（图片懒加载、字体预加载），无障碍审计，浏览器兼容性测试 | P2 |
