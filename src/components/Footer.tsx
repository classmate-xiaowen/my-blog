import React from 'react'

const Footer: React.FC = () => {
  const socialLinks = [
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

  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>个人博客</h3>
            <p style={styles.footerText}>
              展示个人专业形象与成果的平台
            </p>
          </div>
          
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>快速链接</h3>
            <ul style={styles.footerLinks}>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>首页</button></li>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>关于我</button></li>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>项目</button></li>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}>作品</button></li>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}>博客</button></li>
              <li><button style={styles.footerLink} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>联系我</button></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h3 style={styles.footerTitle}>社交媒体</h3>
            <div style={styles.socialLinks}>
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                >
                  <span style={styles.socialIcon}>{link.icon}</span>
                  <span style={styles.socialName}>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div style={styles.footerBottom}>
          <p style={styles.footerCopyright}>
            © {new Date().getFullYear()} 个人博客. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: '#34495e',
    color: 'white',
    padding: '60px 0 30px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px',
  },
  footerSection: {
    flex: 1,
  },
  footerTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#3498db',
  },
  footerText: {
    fontSize: '0.9rem',
    lineHeight: '1.6',
    color: '#ecf0f1',
  },
  footerLinks: {
    listStyle: 'none',
  },
  footerLink: {
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '0.9rem',
    lineHeight: '2',
    transition: 'color 0.3s ease',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    textAlign: 'left' as const,
    '&:hover': {
      color: '#3498db',
    },
  },
  socialLinks: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: '#3498db',
    },
  },
  socialIcon: {
    fontSize: '1.2rem',
    marginRight: '10px',
  },
  socialName: {
    fontSize: '0.9rem',
  },
  footerBottom: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    paddingTop: '30px',
    textAlign: 'center' as const,
  },
  footerCopyright: {
    fontSize: '0.875rem',
    color: '#95a5a6',
  },
}

export default Footer