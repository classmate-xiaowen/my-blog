import React, { useState } from 'react'
import BlogCard from '../components/BlogCard'
import { blogCategories, blogTags, blogArticles, blogArchives } from '../data'

const Blog: React.FC = () => {
  // 使用从data/index.ts导入的数据
  const categories = blogCategories
  const tags = blogTags
  const articles = blogArticles
  const archives = blogArchives

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // 过滤文章
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="section" style={styles.blogSection}>
      <div className="container" style={styles.blogContainer}>
        {/* 主要内容 */}
        <div style={styles.mainContent}>
          <h2 className="section-title">博客文章</h2>
          
          {/* 搜索框 */}
          <div style={styles.searchBox}>
            <input
              type="text"
              placeholder="搜索文章..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          
          {/* 文章列表 */}
          <div style={styles.articlesList}>
            {filteredArticles.map((article) => (
              <div key={article.id} style={styles.articleCard} className="card">
                <h3 style={styles.articleTitle}>{article.title}</h3>
                <div style={styles.articleMeta}>
                  <span style={styles.articleDate}>{article.date}</span>
                  <span style={styles.articleReadCount}>阅读 {article.readCount}</span>
                </div>
                <p style={styles.articleSummary}>{article.summary}</p>
                <div style={styles.articleTags}>
                  {article.tags.map((tag, index) => (
                    <span key={index} style={styles.articleTag} className="tag tag-primary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* 无结果提示 */}
          {filteredArticles.length === 0 && (
            <div style={styles.noResults}>
              <p>没有找到匹配的文章</p>
            </div>
          )}
        </div>
        
        {/* 侧边栏 */}
        <div style={styles.sidebar}>
          {/* 分类 */}
          <div style={styles.sidebarSection}>
            <h3 style={styles.sidebarTitle}>文章分类</h3>
            <ul style={styles.sidebarList}>
              {categories.map((category) => (
                <li key={category.id} style={styles.sidebarListItem}>
                  <button
                    style={{
                      ...styles.sidebarButton,
                      ...(selectedCategory === category.id && styles.sidebarButtonActive)
                    }}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                    <span style={styles.sidebarCount}>{category.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* 标签云 */}
          <div style={styles.sidebarSection}>
            <h3 style={styles.sidebarTitle}>标签云</h3>
            <div style={styles.tagCloud}>
              {tags.map((tag) => (
                <span key={tag.id} style={styles.tagCloudTag}>
                  {tag.name} ({tag.count})
                </span>
              ))}
            </div>
          </div>
          
          {/* 时间归档 */}
          <div style={styles.sidebarSection}>
            <h3 style={styles.sidebarTitle}>时间归档</h3>
            <ul style={styles.sidebarList}>
              {archives.map((archive) => (
                <li key={archive.id} style={styles.sidebarListItem}>
                  <a href="#" style={styles.sidebarLink}>
                    {archive.name}
                    <span style={styles.sidebarCount}>{archive.count}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* 博客卡片 */}
          <div style={styles.sidebarSection}>
            <BlogCard
              title="我的技术博客"
              blogUrl="https://blog.csdn.net/weixin_47002682"
              followers={1250}
              achievements={[
                {
                  id: 1,
                  title: '优质创作者',
                  description: '获得平台优质创作者认证',
                  icon: '🏆'
                },
                {
                  id: 2,
                  title: '100+ 文章',
                  description: '发布了超过100篇技术文章',
                  icon: '📝'
                },
                {
                  id: 3,
                  title: '10万+ 阅读',
                  description: '累计获得超过10万次阅读',
                  icon: '👁️'
                }
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  blogSection: {
    backgroundColor: 'white',
  },
  blogContainer: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap' as const,
  },
  mainContent: {
    flex: 3,
    minWidth: '300px',
  },
  sidebar: {
    flex: 1,
    minWidth: '250px',
  },
  searchBox: {
    marginBottom: '30px',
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
  articlesList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  articleCard: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
    },
  },
  articleTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#34495e',
    marginBottom: '10px',
  },
  articleMeta: {
    display: 'flex',
    gap: '20px',
    marginBottom: '15px',
    fontSize: '0.875rem',
    color: '#7f8c8d',
  },
  articleDate: {
    fontSize: '0.875rem',
  },
  articleReadCount: {
    fontSize: '0.875rem',
  },
  articleSummary: {
    fontSize: '0.95rem',
    color: '#333',
    marginBottom: '15px',
    lineHeight: '1.6',
  },
  articleTags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
  },
  articleTag: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    color: '#3498db',
  },
  noResults: {
    textAlign: 'center' as const,
    padding: '60px 0',
    color: '#7f8c8d',
    fontSize: '1.1rem',
  },
  sidebarSection: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px',
  },
  sidebarTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#34495e',
    marginBottom: '15px',
  },
  sidebarList: {
    listStyle: 'none',
    paddingLeft: '0',
  },
  sidebarListItem: {
    marginBottom: '10px',
  },
  sidebarButton: {
    width: '100%',
    textAlign: 'left' as const,
    padding: '8px 12px',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#333',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '&:hover': {
      color: '#3498db',
    },
  },
  sidebarButtonActive: {
    color: '#3498db',
    fontWeight: '600',
  },
  sidebarLink: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 12px',
    color: '#333',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: '#3498db',
    },
  },
  sidebarCount: {
    fontSize: '0.875rem',
    color: '#7f8c8d',
    backgroundColor: 'rgba(149, 165, 166, 0.1)',
    padding: '2px 8px',
    borderRadius: '10px',
  },
  tagCloud: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '10px',
  },
  tagCloudTag: {
    fontSize: '0.9rem',
    color: '#3498db',
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    padding: '6px 12px',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(52, 152, 219, 0.2)',
    },
  },
}

export default Blog