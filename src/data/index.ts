// 个人信息
export const personalInfo = {
  name: 'Selwyn',
  title: '前端开发工程师',
  bio: '专注于React、TypeScript和前端性能优化的开发工程师，热爱技术分享和开源贡献。我相信技术的本质是解决问题，而不是炫技。每一行代码都应该有它存在的理由，就像每一次呼吸都应该有它的意义。',
  email: 'selwyn@example.com',
  phone: '138-0013-8000',
  location: '北京',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20portrait%20modern%20style&image_size=square',
  socialLinks: [
    {
      name: 'GitHub',
      url: 'https://github.com/classmate-xiaowen',
      icon: '🐱'
    },
    {
      name: 'CSDN',
      url: 'https://blog.csdn.net/weixin_47002682',
      icon: '📝'
    }
  ]
}

// 教育背景
export const education = [
  {
    id: 1,
    degree: '计算机科学与技术',
    school: '北京大学',
    period: '2016.09 - 2020.06',
    description: '主修课程：数据结构、算法、计算机网络、操作系统、数据库原理等。'
  },
  {
    id: 2,
    degree: '软件工程',
    school: '清华大学',
    period: '2020.09 - 2023.06',
    description: '主修课程：高级软件工程、前端框架、移动应用开发、人工智能等。'
  }
]

// 工作经历
export const workExperience = [
  {
    id: 1,
    company: '腾讯科技有限公司',
    position: '前端开发工程师',
    period: '2023.07 - 至今',
    responsibilities: [
      '参与公司核心产品的前端开发，使用React、TypeScript等技术栈',
      '负责组件库的设计和开发，提高团队开发效率',
      '优化前端性能，提升用户体验',
      '参与技术方案的设计和评审'
    ]
  },
  {
    id: 2,
    company: '阿里巴巴集团',
    position: '前端实习生',
    period: '2022.07 - 2023.02',
    responsibilities: [
      '参与电商平台的前端开发',
      '协助开发和维护前端组件',
      '学习和应用最新的前端技术'
    ]
  }
]

// 核心技能
export const skills = [
  { name: 'React', level: 'expert' },
  { name: 'TypeScript', level: 'expert' },
  { name: 'JavaScript', level: 'expert' },
  { name: 'HTML5', level: 'expert' },
  { name: 'CSS3', level: 'expert' },
  { name: 'Vite', level: 'advanced' },
  { name: 'Webpack', level: 'advanced' },
  { name: 'Node.js', level: 'intermediate' }
]

// 专业技能分类
export const skillsByCategory = [
  {
    category: '前端技术',
    items: [
      { name: 'React', level: '90%' },
      { name: 'TypeScript', level: '85%' },
      { name: 'JavaScript', level: '95%' },
      { name: 'HTML5', level: '90%' },
      { name: 'CSS3', level: '85%' }
    ]
  },
  {
    category: '构建工具',
    items: [
      { name: 'Vite', level: '85%' },
      { name: 'Webpack', level: '80%' },
      { name: 'Rollup', level: '70%' }
    ]
  },
  {
    category: '其他技能',
    items: [
      { name: 'Node.js', level: '75%' },
      { name: 'Git', level: '85%' },
      { name: 'Jest', level: '70%' }
    ]
  }
]

// 项目分类
export const projectCategories = [
  { id: 'all', name: '全部' },
  { id: 'frontend', name: '前端开发' },
  { id: 'backend', name: '后端开发' },
  { id: 'fullstack', name: '全栈开发' },
  { id: 'mobile', name: '移动开发' }
]

// 项目列表
export const projects = [
  {
    id: 1,
    title: '个人博客网站',
    category: 'frontend',
    description: '基于React和TypeScript开发的个人博客网站，用于展示个人专业形象与成果。网站包含个人介绍、项目展示、作品展示、博客文章和留言互动等功能模块。',
    techStack: ['React', 'TypeScript', 'Styled Components', 'React Router'],
    responsibilities: [
      '设计并实现网站整体架构',
      '开发响应式布局，确保在不同设备上的良好显示效果',
      '实现路由管理和状态管理',
      '优化页面加载性能，实现懒加载和代码分割'
    ],
    achievements: '网站访问量超过1000次，收到50+条留言反馈',
    githubLink: 'https://github.com/classmate-xiaowen/my-blog',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=personal%20blog%20website%20screenshot&image_size=landscape_16_9'
  },
  {
    id: 2,
    title: '前端组件库',
    category: 'frontend',
    description: '基于React的可复用组件库，包含常用UI组件和工具函数。组件库采用TypeScript开发，提供完整的类型定义和文档。',
    techStack: ['React', 'TypeScript', 'Jest', 'Storybook'],
    responsibilities: [
      '设计组件库的整体架构和API',
      '开发常用UI组件，如按钮、表单、卡片等',
      '编写单元测试和集成测试',
      '使用Storybook构建组件文档'
    ],
    achievements: '组件库被团队内部多个项目使用，提高了开发效率',
    githubLink: 'https://github.com/classmate-xiaowen/react-components',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=frontend%20component%20library%20screenshot&image_size=landscape_16_9'
  },
  {
    id: 3,
    title: '数据可视化工具',
    category: 'frontend',
    description: '基于D3.js开发的数据可视化工具，支持多种图表类型，如折线图、柱状图、饼图等。工具提供了丰富的配置选项，可根据不同需求定制图表。',
    techStack: ['D3.js', 'React', 'TypeScript'],
    responsibilities: [
      '设计数据可视化的核心架构',
      '实现多种图表类型和交互效果',
      '优化大数据量下的渲染性能',
      '提供简洁易用的API接口'
    ],
    achievements: '工具被应用于公司内部数据报表系统，提高了数据分析效率',
    githubLink: 'https://github.com/classmate-xiaowen/data-visualization',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20tool%20screenshot&image_size=landscape_16_9'
  },
  {
    id: 4,
    title: '后端API服务',
    category: 'backend',
    description: '基于Node.js和Express开发的后端API服务，提供用户认证、数据管理等功能。服务采用RESTful API设计，支持多种数据格式。',
    techStack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    responsibilities: [
      '设计API接口和数据库 schema',
      '实现用户认证和授权机制',
      '开发数据管理和业务逻辑',
      '编写API文档和测试用例'
    ],
    achievements: '服务稳定运行超过6个月，处理请求数超过10万次',
    githubLink: 'https://github.com/classmate-xiaowen/backend-api'
  },
  {
    id: 5,
    title: '全栈电商平台',
    category: 'fullstack',
    description: '基于React和Node.js开发的全栈电商平台，包含前端展示、后端管理和数据库设计。平台支持商品管理、购物车、订单处理等功能。',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    responsibilities: [
      '设计并实现前端界面和交互逻辑',
      '开发后端API和业务逻辑',
      '设计数据库 schema 和数据关系',
      '实现支付集成和订单处理流程'
    ],
    achievements: '平台上线后，月销售额超过10万元',
    githubLink: 'https://github.com/classmate-xiaowen/e-commerce'
  }
]

// 最近项目（用于首页展示）
export const recentProjects = projects.slice(0, 3)

// 博客数据
export const blogCategories = [
  { id: 'all', name: '全部', count: 10 },
  { id: 'react', name: 'React', count: 4 },
  { id: 'typescript', name: 'TypeScript', count: 3 },
  { id: 'frontend', name: '前端开发', count: 6 },
  { id: 'backend', name: '后端开发', count: 2 },
  { id: 'tools', name: '开发工具', count: 3 }
]

export const blogTags = [
  { id: 'react', name: 'React', count: 4 },
  { id: 'typescript', name: 'TypeScript', count: 3 },
  { id: 'javascript', name: 'JavaScript', count: 5 },
  { id: 'css', name: 'CSS', count: 3 },
  { id: 'nodejs', name: 'Node.js', count: 2 },
  { id: 'git', name: 'Git', count: 2 },
  { id: 'performance', name: '性能优化', count: 3 },
  { id: 'responsive', name: '响应式设计', count: 2 }
]

export const blogArticles = [
  {
    id: 1,
    title: 'React性能优化实践',
    category: 'react',
    tags: ['react', 'performance', 'frontend'],
    date: '2023-10-15',
    readCount: 1200,
    summary: '本文介绍了React应用的性能优化技巧，包括组件渲染优化、状态管理优化和网络请求优化等方面。'
  },
  {
    id: 2,
    title: 'TypeScript高级类型技巧',
    category: 'typescript',
    tags: ['typescript', 'frontend'],
    date: '2023-09-20',
    readCount: 950,
    summary: '本文深入探讨了TypeScript的高级类型特性，包括条件类型、映射类型和模板字面量类型等。'
  },
  {
    id: 3,
    title: 'CSS Grid布局完全指南',
    category: 'frontend',
    tags: ['css', 'frontend', 'responsive'],
    date: '2023-08-10',
    readCount: 880,
    summary: '本文详细介绍了CSS Grid布局的使用方法和最佳实践，帮助你掌握现代CSS布局技术。'
  },
  {
    id: 4,
    title: 'Node.js异步编程模型',
    category: 'backend',
    tags: ['nodejs', 'backend'],
    date: '2023-07-05',
    readCount: 720,
    summary: '本文深入讲解了Node.js的异步编程模型，包括回调函数、Promise和async/await等。'
  },
  {
    id: 5,
    title: 'Git分支管理最佳实践',
    category: 'tools',
    tags: ['git', 'tools'],
    date: '2023-06-18',
    readCount: 650,
    summary: '本文介绍了Git分支管理的最佳实践，包括分支命名规范、合并策略和代码审查流程等。'
  },
  {
    id: 6,
    title: 'JavaScript闭包详解',
    category: 'frontend',
    tags: ['javascript', 'frontend'],
    date: '2023-05-22',
    readCount: 1050,
    summary: '本文深入解释了JavaScript闭包的概念、原理和应用场景，帮助你更好地理解这一重要特性。'
  }
]

export const blogArchives = [
  { id: '2023-10', name: '2023年10月', count: 1 },
  { id: '2023-09', name: '2023年9月', count: 1 },
  { id: '2023-08', name: '2023年8月', count: 1 },
  { id: '2023-07', name: '2023年7月', count: 1 },
  { id: '2023-06', name: '2023年6月', count: 1 },
  { id: '2023-05', name: '2023年5月', count: 1 }
]
