# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 提供在项目目录中工作的指导说明。

## 项目概述

这是一个极简风格的单页滚动个人网站，采用全屏 scroll-snap 区块切换效果。使用纯 HTML/CSS/JavaScript 构建（无框架依赖），整体设计追求"少即是多"的理念。网站采用暖色调配色方案，以象牙白/奶油色为主背景，搭配赭石色/棕色作为强调色。

## 项目结构

```
/
├── index.html              # 主 HTML 文件
├── css/
│   ├── variables.css       # CSS 变量（颜色、字体、间距、过渡动画）
│   ├── base.css            # 重置样式和排版基础
│   ├── layout.css          # 布局与 scroll-snap 滚动吸附
│   ├── components.css      # 组件样式（卡片、时间线、导航等）
│   ├── animations.css      # 动效定义与 prefers-reduced-motion 支持
│   └── main.css            # 主样式文件（导入所有 CSS 模块）
├── js/
│   ├── main.js             # JS 入口，动态版权年份
│   ├── scroll-reveal.js    # 基于 IntersectionObserver 的交错渐显动画
│   └── navigation.js       # 导航逻辑、移动端汉堡菜单、滚动状态
├── assets/
│   └── favicon.svg         # SVG 图标
└── docs/
    └── README.md           # 技术方案文档
```

## 开发环境

### 启动本地服务器

由于项目使用 ES Module（`type="module"`），必须通过本地服务器预览，不能直接双击打开 HTML 文件。

```bash
# 方式一：使用 npx serve（推荐）
npx serve .

# 方式二：使用 Python 内置服务器
python -m http.server 8080

# 浏览器访问
open http://localhost:3000  # 或 http://localhost:8080
```

### 技术栈

- **HTML5**: 语义化标签
- **CSS3**: CSS 变量、Scroll Snap、Flexbox、Grid
- **JavaScript**: ES6+ 模块化、IntersectionObserver API
- **字体**: Google Fonts（Cormorant Garamond + DM Sans）
- **无框架依赖**

## 架构说明

### CSS 模块化结构

CSS 文件通过 `main.css` 按顺序导入：

| 文件 | 作用 |
|------|------|
| `variables.css` | CSS 自定义属性（颜色、字体、间距、过渡时间） |
| `base.css` | 样式重置与排版基础 |
| `layout.css` | Scroll-snap 布局、导航栏、滚动指示器 |
| `components.css` | 各区块具体样式（Hero、About、Timeline、Cards） |
| `animations.css` | 渐显动画、`prefers-reduced-motion` 降级方案 |

### JavaScript 模块结构

| 文件 | 功能 |
|------|------|
| `main.js` | 入口文件，设置版权年份，初始化各模块 |
| `scroll-reveal.js` | 滚动渐显动画，使用 IntersectionObserver |
| `navigation.js` | 导航栏滚动状态、平滑滚动、移动端菜单、活跃链接高亮 |

### 页面区块划分

1. **Hero Section** (`#hero`) - 全屏欢迎页，居中布局姓名和副标题
2. **About Section** (`#about`) - 个人介绍，头像 + 文字描述
3. **Experience Section** (`#experience`) - 工作经历，时间线布局
4. **Portfolio Section** (`#portfolio`) - 作品集，网格/卡片布局
5. **Interests Section** (`#interests`) - 兴趣爱好，图标网格
6. **Contact Section** (`#contact`) - 联系方式，社交链接

## 关键实现细节

### Scroll-Snap 配置

```css
html {
  scroll-snap-type: y proximity;  /* 使用 proximity 模式实现柔和吸附 */
  scroll-behavior: smooth;
}

section {
  scroll-snap-align: start;
  min-height: 100vh;
  min-height: 100dvh;  /* 动态视口高度，解决 iOS Safari 地址栏问题 */
}
```

- 使用 `proximity` 而非 `mandatory`，提供更自然的滚动体验
- 移动端（< 768px）禁用 scroll-snap

### 移动端适配

- 使用 `100dvh` 单位解决 iOS Safari 地址栏导致的视口跳动问题
- 移动端使用汉堡菜单按钮（`nav__toggle`）展开导航抽屉
- 响应式断点：`480px`（小屏）、`768px`（平板）、`1024px`（桌面）、`1440px`（宽屏）

### 导航活跃状态

使用 IntersectionObserver 监听各 section 可见性，自动高亮对应导航链接：

```javascript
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
```

## 配色方案

| 变量名 | 色值 | 用途 |
|--------|------|------|
| `--color-bg-primary` | `#FAF7F2` | 主背景（象牙白） |
| `--color-bg-secondary` | `#F5F0E8` | 次要背景（奶油色） |
| `--color-accent-primary` | `#A08060` | 主要强调（深赭石） |
| `--color-accent-secondary` | `#B8956A` | 次要强调（陶土色） |
| `--color-accent-dark` | `#5D4037` | 标题、深棕强调 |
| `--color-text-primary` | `#3D3D3D` | 正文文字 |
| `--color-text-secondary` | `#5A5A5A` | 次要文字 |

### 字体系统

- **标题字体**: Cormorant Garamond（衬线体，优雅经典）
- **正文字体**: DM Sans（无衬线，清晰易读）
- **中文字体回退**: `PingFang SC`, `Microsoft YaHei`, `Noto Serif SC`

## 动画效果

### 页面加载动画

元素按梯队依次淡入：
- 导航栏 → 英雄标题 → 副标题 → 滚动提示箭头

### 滚动渐显动画（IntersectionObserver）

- 阈值：`0.15`，元素进入视口 15% 时触发动画
- 效果：淡入 + 上移 40px
- 交错延迟：同区块内相邻元素间隔 100ms

### Hover 微交互

- **作品集卡片**: `translateY(-8px)` + 阴影加深
- **导航链接**: 下划线从左向右展开
- **图片**: 轻微放大 `scale(1.05)`

## 无障碍性

- 跳转到主内容的链接（Skip Link）
- `prefers-reduced-motion` 支持，禁用动画时立即显示
- WCAG 2.1 AA 标准颜色对比度
- 语义化 HTML（`nav`, `main`, `section`, `article`, `footer`）
- 导航链接带 `aria-label`
- 图片提供 `alt` 属性
- 键盘可访问的导航

## 常用命令

```bash
# 启动本地服务器（必须）
npx serve .

# 或使用 Python
python -m http.server 8080

# 查看效果
open http://localhost:3000
```

## 注意事项

1. **ES Module 限制**: 由于使用 `type="module"`，不可直接双击打开 HTML 文件，必须通过本地服务器
2. **图片资源**: `assets/` 目录下需要提供 `portrait.jpg`、`project1.jpg`、`project2.jpg`、`project3.jpg` 等图片
3. **移动端测试**: 建议在真实移动设备上测试 scroll-snap 行为和汉堡菜单
4. **颜色对比度**: 所有颜色组合已验证符合 WCAG AA 标准（≥4.5:1）
