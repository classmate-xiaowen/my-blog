import React from 'react'

interface Achievement {
  id: number
  title: string
  description: string
  icon: string
}

interface BlogCardProps {
  title: string
  blogUrl: string
  followers: number
  achievements: Achievement[]
}

const BlogCard: React.FC<BlogCardProps> = ({ title, blogUrl, followers, achievements }) => {
  return (
    <div style={styles.card} className="card">
      {/* 卡片头部 */}
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
      </div>
      
      {/* 博客链接 */}
      <div style={styles.linkSection}>
        <a 
          href={blogUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={styles.blogLink}
        >
          查看博客 →
        </a>
      </div>
      
      {/* 粉丝数量 */}
      <div style={styles.followersSection}>
        <div style={styles.followersCount}>{followers}</div>
        <div style={styles.followersLabel}>粉丝</div>
      </div>
      
      {/* 成就展示 */}
      <div style={styles.achievementsSection}>
        <h4 style={styles.achievementsTitle}>关键成就</h4>
        <div style={styles.achievementsList}>
          {achievements.map((achievement) => (
            <div key={achievement.id} style={styles.achievementItem}>
              <span style={styles.achievementIcon}>{achievement.icon}</span>
              <div style={styles.achievementContent}>
                <div style={styles.achievementTitle}>{achievement.title}</div>
                <div style={styles.achievementDescription}>{achievement.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    minWidth: '300px',
  },
  header: {
    marginBottom: '20px',
  },
  title: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#111827',
    margin: 0,
  },
  linkSection: {
    marginBottom: '24px',
  },
  blogLink: {
    display: 'inline-block',
    color: '#6366f1',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  followersSection: {
    display: 'flex',
    alignItems: 'baseline',
    marginBottom: '24px',
    paddingBottom: '24px',
    borderBottom: '1px solid #e5e7eb',
  },
  followersCount: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#111827',
    marginRight: '8px',
  },
  followersLabel: {
    fontSize: '1rem',
    color: '#6b7280',
    fontWeight: '500',
  },
  achievementsSection: {
    marginTop: '8px',
  },
  achievementsTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#111827',
    margin: '0 0 16px 0',
  },
  achievementsList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px',
  },
  achievementItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  achievementIcon: {
    fontSize: '1.2rem',
    marginTop: '2px',
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '4px',
  },
  achievementDescription: {
    fontSize: '0.875rem',
    color: '#6b7280',
    lineHeight: '1.4',
  },
}

export default BlogCard
