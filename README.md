# 个人博客网站

一个基于React和TypeScript的个人博客网站，展示个人专业形象与成果的平台。

## 功能特点

- **个人介绍**：展示个人基本信息、教育背景和工作经历
- **项目展示**：展示个人项目，包括前端开发、后端开发和全栈开发项目
- **作品展示**：展示个人作品，包括设计作品、开发作品等
- **博客文章**：展示技术博客文章，支持分类和标签筛选
- **联系我**：提供联系方式和留言功能
- **响应式设计**：适配不同屏幕尺寸，包括桌面端、平板和移动端
- **现代UI设计**：采用现代、简洁的设计风格，使用渐变背景和阴影效果

## 技术栈

- **前端框架**：React 18+ with TypeScript
- **构建工具**：Vite
- **样式方案**：内联样式（CSS-in-JS）
- **状态管理**：React useState, useEffect
- **数据管理**：集中式数据管理（src/data/index.ts）

## 项目结构

```
my-blog/
├── public/             # 静态资源
├── src/                # 源代码
│   ├── components/     # 组件
│   │   ├── Header.tsx  # 导航头部
│   │   ├── Footer.tsx  # 页脚
│   │   └── BlogCard.tsx # 博客卡片组件
│   ├── pages/          # 页面
│   │   ├── Home.tsx    # 首页
│   │   ├── About.tsx   # 关于我
│   │   ├── Projects.tsx # 项目
│   │   ├── Works.tsx   # 作品
│   │   ├── Blog.tsx    # 博客
│   │   └── Contact.tsx # 联系我
│   ├── data/           # 数据
│   │   └── index.ts    # 集中式数据管理
│   ├── App.tsx         # 应用入口
│   ├── main.tsx        # 主入口
│   └── index.css       # 全局样式
├── package.json        # 项目配置
├── tsconfig.json       # TypeScript配置
├── vite.config.ts      # Vite配置
└── README.md           # 项目说明
```

## 安装步骤

1. **克隆项目**

```bash
git clone https://github.com/classmate-xiaowen/my-blog.git
cd my-blog
```

2. **安装依赖**

```bash
npm install
```

3. **启动开发服务器**

```bash
npm run dev
```

4. **构建生产版本**

```bash
npm run build
```

## 使用方法

### 开发模式

运行 `npm run dev` 启动开发服务器，然后在浏览器中访问 http://localhost:5173/ 查看网站。

### 生产模式

运行 `npm run build` 构建生产版本，生成的文件会保存在 `dist` 目录中。

## 数据管理

项目的数据集中管理在 `src/data/index.ts` 文件中，包括：

- 个人信息（personalInfo）
- 教育背景（education）
- 工作经历（workExperience）
- 核心技能（skills）
- 专业技能分类（skillsByCategory）
- 项目分类（projectCategories）
- 项目列表（projects）
- 最近项目（recentProjects）
- 博客分类（blogCategories）
- 博客标签（blogTags）
- 博客文章（blogArticles）
- 博客时间归档（blogArchives）

你可以修改这些数据来更新网站内容。

## 自定义配置

### 网站标题和logo

修改 `src/components/Header.tsx` 文件中的logoText变量来更改网站标题。

### 网站样式

修改 `src/index.css` 文件中的CSS变量来更改网站的颜色方案。

### 导航链接

修改 `src/components/Header.tsx` 文件中的navLinks数组来更改导航链接。

## 响应式设计

网站采用响应式设计，适配不同屏幕尺寸：

- 桌面端（> 768px）：显示完整导航栏
- 移动端（≤ 768px）：显示汉堡菜单

## 浏览器兼容性

网站支持主流浏览器，包括：

- Chrome
- Firefox
- Safari
- Edge

## 许可证

MIT

## 作者

Selwyn

- GitHub: [classmate-xiaowen](https://github.com/classmate-xiaowen)
- CSDN: [weixin_47002682](https://blog.csdn.net/weixin_47002682)
