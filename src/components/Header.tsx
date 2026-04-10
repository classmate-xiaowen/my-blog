import React, { useState, useEffect } from 'react'

// 将navLinks移到组件外部，避免每次渲染都重新创建
const navLinks = [
  { name: '首页', id: 'home' },
  { name: '关于我', id: 'about' },
  { name: '项目', id: 'projects' },
  { name: '作品', id: 'works' },
  { name: '博客', id: 'blog' },
  { name: '联系我', id: 'contact' }
]

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isMobile, setIsMobile] = useState(false)

  // 平滑滚动到指定部分
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  // 监听滚动，更新当前激活的导航项
  useEffect(() => {
    // 定义handleScroll函数
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (const link of navLinks) {
        const element = document.getElementById(link.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(link.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 响应式样式
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(max-width: 768px)')
      
      const handleMediaQuery = (e: MediaQueryListEvent) => {
        setIsMobile(e.matches)
      }
      
      handleMediaQuery({ matches: mediaQuery.matches } as MediaQueryListEvent)
      mediaQuery.addEventListener('change', handleMediaQuery)
      
      // 清理函数
      return () => {
        mediaQuery.removeEventListener('change', handleMediaQuery)
      }
    }
  }, [])

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <div style={styles.logo} onClick={() => scrollToSection('home')}>
          <span style={styles.logoText}>Selwyn</span>
        </div>
        
        {/* 桌面端导航 */}
        {!isMobile && (
          <nav style={styles.nav}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                style={{
                  ...styles.navLink,
                  ...(activeSection === link.id && styles.navLinkActive)
                }}
                onClick={() => scrollToSection(link.id)}
              >
                {link.name}
              </button>
            ))}
          </nav>
        )}
        
        {/* 移动端菜单按钮 */}
        {isMobile && (
          <button
            style={styles.menuButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        )}
      </div>
      
      {/* 移动端导航菜单 */}
      {isMenuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              style={{
                ...styles.mobileNavLink,
                ...(activeSection === link.id && styles.mobileNavLinkActive)
              }}
              onClick={() => scrollToSection(link.id)}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

const styles = {
  header: {
    backgroundColor: 'white',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    position: 'sticky' as const,
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0',
  },
  logo: {
    textDecoration: 'none',
    cursor: 'pointer',
  },
  logoText: {
    fontSize: '1.8rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  nav: {
    display: 'flex',
    gap: '30px',
  },
  navLink: {
    color: '#111827',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    padding: '8px 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  navLinkActive: {
    color: '#6366f1',
  },
  menuButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease',
  },
  mobileMenu: {
    backgroundColor: 'white',
    padding: '20px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
    borderRadius: '0 0 12px 12px',
  },
  mobileNavLink: {
    display: 'block',
    padding: '12px 0',
    color: '#111827',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    borderRadius: '8px',
    paddingLeft: '12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left' as const,
  },
  mobileNavLinkActive: {
    color: '#6366f1',
    backgroundColor: '#f3f4f6',
  },
}

export default Header