import React, { useState } from 'react'
import { projectCategories, projects } from '../data'

const Projects: React.FC = () => {

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedProject, setExpandedProject] = useState<number | null>(null)

  // 过滤项目
  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section className="section" style={styles.projectsSection}>
      <div className="container">
        <h2 className="section-title">项目经历</h2>
        
        {/* 分类筛选 */}
        <div style={styles.categoryFilter}>
          {projectCategories.map((category) => (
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
        
        {/* 项目列表 */}
        <div style={styles.projectsGrid}>
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              style={styles.projectCard} 
              className="card"
            >
              <div style={styles.projectHeader}>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <button
                  style={styles.expandButton}
                  onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                >
                  {expandedProject === project.id ? '收起' : '展开'}
                </button>
              </div>
              
              <p style={styles.projectDescription}>{project.description}</p>
              
              <div style={styles.projectTechStack}>
                <h4 style={styles.projectTechStackTitle}>技术栈</h4>
                <div style={styles.projectTechTags}>
                  {project.techStack.map((tech, index) => (
                    <span key={index} style={styles.projectTechTag} className="tag tag-primary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* 展开详情 */}
              {expandedProject === project.id && (
                <div style={styles.projectDetails}>
                  <div style={styles.projectResponsibilities}>
                    <h4 style={styles.projectDetailsTitle}>个人职责</h4>
                    <ul style={styles.projectResponsibilitiesList}>
                      {project.responsibilities.map((responsibility, index) => (
                        <li key={index} style={styles.projectResponsibilityItem}>
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={styles.projectAchievements}>
                    <h4 style={styles.projectDetailsTitle}>项目成果</h4>
                    <p style={styles.projectAchievementsText}>{project.achievements}</p>
                  </div>
                  
                  <div style={styles.projectLinks}>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={styles.projectGithubLink}
                    >
                      查看GitHub仓库
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  projectsSection: {
    backgroundColor: 'white',
  },
  categoryFilter: {
    display: 'flex',
    gap: '10px',
    marginBottom: '40px',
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
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '30px',
  },
  projectCard: {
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
  projectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
  },
  projectTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#34495e',
    margin: 0,
  },
  expandButton: {
    padding: '4px 12px',
    borderRadius: '4px',
    border: '1px solid #3498db',
    backgroundColor: 'white',
    color: '#3498db',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#3498db',
      color: 'white',
    },
  },
  projectDescription: {
    fontSize: '0.95rem',
    color: '#7f8c8d',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  projectTechStack: {
    marginBottom: '20px',
  },
  projectTechStackTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#34495e',
    marginBottom: '10px',
  },
  projectTechTags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
  },
  projectTechTag: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    backgroundColor: 'rgba(52, 152, 219, 0.1)',
    color: '#3498db',
  },
  projectDetails: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #ecf0f1',
  },
  projectDetailsTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#34495e',
    marginBottom: '10px',
  },
  projectResponsibilities: {
    marginBottom: '20px',
  },
  projectResponsibilitiesList: {
    listStyle: 'none',
    paddingLeft: '0',
  },
  projectResponsibilityItem: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#333',
    marginBottom: '8px',
    position: 'relative' as const,
    paddingLeft: '20px',
    '&::before': {
      content: '•',
      position: 'absolute' as const,
      left: '0',
      color: '#3498db',
      fontWeight: 'bold',
    },
  },
  projectAchievements: {
    marginBottom: '20px',
  },
  projectAchievementsText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#333',
  },
  projectLinks: {
    marginTop: '15px',
  },
  projectGithubLink: {
    display: 'inline-block',
    padding: '8px 16px',
    borderRadius: '4px',
    backgroundColor: '#3498db',
    color: 'white',
    fontSize: '0.9rem',
    fontWeight: '500',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#2980b9',
    },
  },
}

export default Projects