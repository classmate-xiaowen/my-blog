import React from 'react'
import { personalInfo, skills, recentProjects } from '../data'

const Home: React.FC = () => {

  return (
    <div>
      {/* Hero 部分 */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Hi, I am <span style={styles.heroName}>{personalInfo.name}</span>
            </h1>
            <p style={styles.heroSubtitle}>{personalInfo.title}</p>
            <p style={styles.heroBio}>{personalInfo.bio}</p>
            <div style={styles.heroButtons}>
              <div style={styles.heroButton} onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                了解更多
              </div>
              <div style={styles.heroButtonSecondary} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                联系我
              </div>
            </div>
            <div style={styles.heroSocial}>
              {personalInfo.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.heroSocialLink}
                  title={link.name}
                >
                  <span style={styles.heroSocialIcon}>{link.icon}</span>
                </a>
              ))}
            </div>
          </div>
          <div style={styles.heroImage}>
            <div style={styles.heroImageWrapper}>
              <img 
                src={personalInfo.avatar} 
                alt={`${personalInfo.name}的头像`} 
                style={styles.avatar}
              />
              <div style={styles.heroImageGlow}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 技能部分 */}
      <section className="section" style={styles.skillsSection}>
        <div className="container">
          <h2 className="section-title">核心技能</h2>
          <p style={styles.sectionDescription}>我专注于前端开发技术，不断学习和探索新的技术栈</p>
          <div style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} style={styles.skillCard}>
                <div style={styles.skillName}>{skill.name}</div>
                <div style={styles.skillLevel}>
                  <div 
                    style={{
                      ...styles.skillLevelBar,
                      width: skill.level === 'expert' ? '90%' : 
                             skill.level === 'advanced' ? '75%' : '60%'
                    }}
                  ></div>
                </div>
                <div style={styles.skillLevelText}>
                  {skill.level === 'expert' ? '专家' : 
                   skill.level === 'advanced' ? '高级' : '中级'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 最近项目部分 */}
      <section className="section" style={styles.projectsSection}>
        <div className="container">
          <h2 className="section-title">最近项目</h2>
          <p style={styles.sectionDescription}>每个项目都是一次思考的结晶，一次问题的解答</p>
          <div style={styles.projectsGrid}>
            {recentProjects.map((project) => (
              <div key={project.id} style={styles.projectCard} className="card">
                <div style={styles.projectImage}>
                  <img src={project.image} alt={project.title} style={styles.projectImageSrc} />
                </div>
                <div style={styles.projectContent}>
                  <h3 style={styles.projectTitle}>{project.title}</h3>
                  <p style={styles.projectDescription}>{project.description}</p>
                  <div style={styles.projectTechStack}>
                    {project.techStack.map((tech, index) => (
                      <span key={index} style={styles.projectTechTag} className="tag tag-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div style={styles.projectLink} onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>查看详情 →</div>
                </div>
              </div>
            ))}
          </div>
          <div style={styles.projectsMore}>
            <div style={styles.projectsMoreButton} className="btn btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              查看更多项目
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    color: 'white',
    padding: '150px 0',
    position: 'relative' as const,
    overflow: 'hidden',
  },
  heroContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap' as const,
    position: 'relative' as const,
    zIndex: 2,
  },
  heroContent: {
    flex: 1,
    minWidth: '300px',
    marginBottom: '40px',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  heroName: {
    background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: '1.8rem',
    marginBottom: '20px',
    opacity: '0.9',
    fontWeight: '500',
  },
  heroBio: {
    fontSize: '1.1rem',
    marginBottom: '30px',
    opacity: '0.9',
    lineHeight: '1.6',
    maxWidth: '600px',
  },
  heroButtons: {
    display: 'flex',
    gap: '15px',
    marginBottom: '30px',
    flexWrap: 'wrap' as const,
  },
  heroButton: {
    backgroundColor: 'white',
    color: '#6366f1',
    padding: '14px 28px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: '#f8f9fa',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
    },
  },
  heroButtonSecondary: {
    backgroundColor: 'transparent',
    color: 'white',
    padding: '14px 28px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    border: '2px solid white',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: 'white',
      color: '#6366f1',
      transform: 'translateY(-3px)',
    },
  },
  heroSocial: {
    display: 'flex',
    gap: '15px',
  },
  heroSocialLink: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      transform: 'translateY(-4px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
  },
  heroSocialIcon: {
    fontSize: '1.4rem',
  },
  heroImage: {
    flex: 1,
    minWidth: '300px',
    display: 'flex',
    justifyContent: 'center',
  },
  heroImageWrapper: {
    position: 'relative' as const,
  },
  avatar: {
    width: '320px',
    height: '320px',
    borderRadius: '50%',
    objectFit: 'cover' as const,
    border: '4px solid white',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    position: 'relative' as const,
    zIndex: 2,
  },
  heroImageGlow: {
    position: 'absolute' as const,
    top: '-20px',
    left: '-20px',
    right: '-20px',
    bottom: '-20px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    opacity: '0.3',
    zIndex: 1,
    animation: 'pulse 3s ease-in-out infinite',
  },
  skillsSection: {
    backgroundColor: 'white',
  },
  sectionDescription: {
    textAlign: 'center' as const,
    fontSize: '1.1rem',
    color: '#6b7280',
    marginBottom: '60px',
    maxWidth: '700px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  skillCard: {
    backgroundColor: '#f9fafb',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
    },
  },
  skillName: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#111827',
  },
  skillLevel: {
    height: '10px',
    backgroundColor: '#e5e7eb',
    borderRadius: '8px',
    overflow: 'hidden',
    marginBottom: '12px',
  },
  skillLevelBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
    borderRadius: '8px',
    transition: 'width 0.5s ease',
  },
  skillLevelText: {
    fontSize: '0.875rem',
    color: '#6b7280',
    fontWeight: '500',
  },
  projectsSection: {
    backgroundColor: '#f9fafb',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '32px',
    marginBottom: '48px',
  },
  projectCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
    },
  },
  projectImage: {
    height: '200px',
    overflow: 'hidden',
  },
  projectImageSrc: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
    transition: 'transform 0.5s ease',
  },
  projectContent: {
    padding: '24px',
  },
  projectTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '12px',
  },
  projectDescription: {
    fontSize: '0.95rem',
    color: '#6b7280',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  projectTechStack: {
    marginBottom: '20px',
  },
  projectTechTag: {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    marginRight: '8px',
    marginBottom: '8px',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    color: '#6366f1',
  },
  projectLink: {
    color: '#6366f1',
    fontSize: '0.95rem',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block',
    marginTop: '10px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      color: '#4f46e5',
      transform: 'translateX(5px)',
    },
  },
  projectsMore: {
    textAlign: 'center' as const,
  },
  projectsMoreButton: {
    display: 'inline-block',
    padding: '14px 28px',
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    color: 'white',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 20px rgba(99, 102, 241, 0.4)',
    },
  },
}

export default Home