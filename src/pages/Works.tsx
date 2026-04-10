import React, { useState } from 'react'

const Works: React.FC = () => {
  // 模拟数据 - 作品分类
  const categories = [
    { id: 'all', name: '全部' },
    { id: 'article', name: '技术文章' },
    { id: 'project', name: '项目作品' },
    { id: 'demo', name: '演示作品' },
    { id: 'other', name: '其他' }
  ]

  // 模拟数据 - 作品列表
  const works = [
    {
      id: 1,
      title: 'React性能优化实践',
      category: 'article',
      description: '本文介绍了React应用的性能优化技巧，包括组件渲染优化、状态管理优化和网络请求优化等方面。',
      tags: ['React', '性能优化', '前端'],
      date: '2023-10-15',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20performance%20optimization%20article%20cover&image_size=landscape_16_9'
    },
    {
      id: 2,
      title: 'TypeScript高级类型技巧',
      category: 'article',
      description: '本文深入探讨了TypeScript的高级类型特性，包括条件类型、映射类型和模板字面量类型等。',
      tags: ['TypeScript', '类型系统', '前端'],
      date: '2023-09-20',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20advanced%20types%20article%20cover&image_size=landscape_16_9'
    },
    {
      id: 3,
      title: '前端组件库设计与实现',
      category: 'project',
      description: '基于React和TypeScript开发的可复用组件库，包含常用UI组件和工具函数。',
      tags: ['React', 'TypeScript', '组件库'],
      date: '2023-08-10',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=frontend%20component%20library%20design&image_size=landscape_16_9'
    },
    {
      id: 4,
      title: '数据可视化Dashboard',
      category: 'demo',
      description: '基于D3.js和React开发的数据可视化仪表盘，展示各种数据图表和交互效果。',
      tags: ['D3.js', '数据可视化', 'React'],
      date: '2023-07-05',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20dashboard&image_size=landscape_16_9'
    },
    {
      id: 5,
      title: '响应式网页设计实践',
      category: 'article',
      description: '本文介绍了响应式网页设计的原则和实践，包括媒体查询、弹性布局和移动优先设计等。',
      tags: ['响应式设计', 'CSS', '前端'],
      date: '2023-06-18',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=responsive%20web%20design%20article%20cover&image_size=landscape_16_9'
    },
    {
      id: 6,
      title: 'Node.js后端API开发',
      category: 'project',
      description: '基于Node.js和Express开发的后端API服务，提供用户认证、数据管理等功能。',
      tags: ['Node.js', 'Express', '后端'],
      date: '2023-05-22',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20backend%20API%20development&image_size=landscape_16_9'
    }
  ]

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // 过滤作品
  const filteredWorks = works.filter(work => {
    const matchesCategory = selectedCategory === 'all' || work.category === selectedCategory
    const matchesSearch = work.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         work.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="section" style={styles.worksSection}>
      <div className="container">
        <h2 className="section-title">作品展示</h2>
        
        {/* 搜索和筛选 */}
        <div style={styles.filterContainer}>
          <div style={styles.searchBox}>
            <input
              type="text"
              placeholder="搜索作品..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          
          <div style={styles.categoryFilter}>
            {categories.map((category) => (
              <button
                key={category.id}
                style={{
                  ...styles.categoryButton,
                  ...(selectedCategory === category.id && styles.categoryButtonActive)
                }}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* 作品列表 */}
        <div style={styles.worksGrid}>
          {filteredWorks.map((work) => (
            <div key={work.id} style={styles.workCard} className="card">
              <div style={styles.workImage}>
                <img src={work.image} alt={work.title} style={styles.image} />
              </div>
              <div style={styles.workContent}>
                <h3 style={styles.workTitle}>{work.title}</h3>
                <p style={styles.workDate}>{work.date}</p>
                <p style={styles.workDescription}>{work.description}</p>
                <div style={styles.workTags}>
                  {work.tags.map((tag, index) => (
                    <span key={index} style={styles.workTag} className="tag tag-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* 无结果提示 */}
        {filteredWorks.length === 0 && (
          <div style={styles.noResults}>
            <p>没有找到匹配的作品</p>
          </div>
        )}
      </div>
    </section>
  )
}

const styles = {
  worksSection: {
    backgroundColor: '#f9f9f9',
  },
  filterContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
    marginBottom: '40px',
  },
  searchBox: {
    width: '100%',
    maxWidth: '600px',
    margin: '0 auto',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    '&:focus': {
      outline: 'none',
      borderColor: '#3498db',
      boxShadow: '0 0 0 2px rgba(52, 152, 219, 0.2)',
    },
  },
  categoryFilter: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap' as const,
  },
  categoryButton: {
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid #3498db',
    backgroundColor: 'white',
    color: '#3498db',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(52, 152, 219, 0.1)',
    },
  },
  categoryButtonActive: {
    backgroundColor: '#3498db',
    color: 'white',
  },
  worksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '30px',
  },
  workCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
    },
  },
  workImage: {
    height: '200px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  },
  workContent: {
    padding: '20px',
  },
  workTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#34495e',
    marginBottom: '8px',
  },
  workDate: {
    fontSize: '0.875rem',
    color: '#7f8c8d',
    marginBottom: '12px',
  },
  workDescription: {
    fontSize: '0.95rem',
    color: '#333',
    marginBottom: '16px',
    lineHeight: '1.6',
  },
  workTags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
  },
  workTag: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
    color: '#2ecc71',
  },
  noResults: {
    textAlign: 'center' as const,
    padding: '60px 0',
    color: '#7f8c8d',
    fontSize: '1.1rem',
  },
}

export default Works