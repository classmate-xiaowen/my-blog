import React from 'react'
import { personalInfo, education, workExperience, skillsByCategory } from '../data'

const About: React.FC = () => {

  return (
    <div>
      {/* 个人基本信息 */}
      <section style={styles.basicInfoSection} className="section">
        <div className="container" style={styles.basicInfoContainer}>
          <div style={styles.basicInfoImage}>
            <img 
              src={personalInfo.avatar} 
              alt={`${personalInfo.name}的头像`} 
              style={styles.avatar}
            />
          </div>
          <div style={styles.basicInfoContent}>
            <h2 className="section-title" style={styles.basicInfoTitle}>{personalInfo.name}</h2>
            <p style={styles.basicInfoSubtitle}>{personalInfo.title}</p>
            <div style={styles.basicInfoDetails}>
              <p style={styles.basicInfoDetail}><strong>邮箱：</strong>{personalInfo.email}</p>
              <p style={styles.basicInfoDetail}><strong>电话：</strong>{personalInfo.phone}</p>
              <p style={styles.basicInfoDetail}><strong>所在地：</strong>{personalInfo.location}</p>
            </div>
            <p style={styles.basicInfoBio}>{personalInfo.bio}</p>
          </div>
        </div>
      </section>

      {/* 教育背景 */}
      <section style={styles.educationSection} className="section">
        <div className="container">
          <h2 className="section-title">教育背景</h2>
          <div className="timeline">
            {education.map((item, index) => (
              <div 
                key={item.id} 
                className={`timeline-item ${index % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}
              >
                <div className="timeline-content">
                  <h3 style={styles.timelineTitle}>{item.degree}</h3>
                  <p style={styles.timelineSubtitle}>{item.school}</p>
                  <p style={styles.timelinePeriod}>{item.period}</p>
                  <p style={styles.timelineDescription}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 工作经历 */}
      <section style={styles.workSection} className="section">
        <div className="container">
          <h2 className="section-title">工作经历</h2>
          <div className="timeline">
            {workExperience.map((item, index) => (
              <div 
                key={item.id} 
                className={`timeline-item ${index % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}
              >
                <div className="timeline-content">
                  <h3 style={styles.timelineTitle}>{item.position}</h3>
                  <p style={styles.timelineSubtitle}>{item.company}</p>
                  <p style={styles.timelinePeriod}>{item.period}</p>
                  <ul style={styles.timelineResponsibilities}>
                    {item.responsibilities.map((responsibility, idx) => (
                      <li key={idx} style={styles.timelineResponsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 专业技能 */}
      <section style={styles.skillsSection} className="section">
        <div className="container">
          <h2 className="section-title">专业技能</h2>
          <div style={styles.skillsGrid}>
            {skillsByCategory.map((category, index) => (
              <div key={index} style={styles.skillCategory}>
                <h3 style={styles.skillCategoryTitle}>{category.category}</h3>
                <div style={styles.skillItems}>
                  {category.items.map((skill, idx) => (
                    <div key={idx} style={styles.skillItem}>
                      <div style={styles.skillItemName}>{skill.name}</div>
                      <div style={styles.skillItemLevel}>
                        <div 
                          style={{
                            ...styles.skillItemLevelBar,
                            width: skill.level
                          }}
                        ></div>
                      </div>
                      <div style={styles.skillItemLevelText}>{skill.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  basicInfoSection: {
    backgroundColor: 'white',
  },
  basicInfoContainer: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '40px',
    alignItems: 'center',
  },
  basicInfoImage: {
    flex: 1,
    minWidth: '300px',
    display: 'flex',
    justifyContent: 'center',
  },
  avatar: {
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    objectFit: 'cover' as const,
    border: '5px solid #3498db',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  },
  basicInfoContent: {
    flex: 2,
    minWidth: '300px',
  },
  basicInfoTitle: {
    textAlign: 'left' as const,
    marginBottom: '10px',
  },
  basicInfoSubtitle: {
    fontSize: '1.2rem',
    color: '#3498db',
    marginBottom: '20px',
    fontWeight: '600',
  },
  basicInfoDetails: {
    marginBottom: '20px',
  },
  basicInfoDetail: {
    fontSize: '1rem',
    marginBottom: '8px',
  },
  basicInfoBio: {
    fontSize: '1.05rem',
    lineHeight: '1.6',
    color: '#7f8c8d',
  },
  educationSection: {
    backgroundColor: '#f9f9f9',
  },
  workSection: {
    backgroundColor: 'white',
  },
  timelineTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '5px',
    color: '#34495e',
  },
  timelineSubtitle: {
    fontSize: '1rem',
    color: '#3498db',
    marginBottom: '5px',
    fontWeight: '500',
  },
  timelinePeriod: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
    marginBottom: '15px',
  },
  timelineDescription: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#333',
  },
  timelineResponsibilities: {
    listStyle: 'none',
    paddingLeft: '0',
  },
  timelineResponsibility: {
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
  skillsSection: {
    backgroundColor: '#f9f9f9',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  skillCategory: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  skillCategoryTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#34495e',
  },
  skillItems: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  skillItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '5px',
  },
  skillItemName: {
    fontSize: '0.95rem',
    fontWeight: '500',
    color: '#333',
  },
  skillItemLevel: {
    height: '8px',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  skillItemLevelBar: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: '4px',
    transition: 'width 0.5s ease',
  },
  skillItemLevelText: {
    fontSize: '0.875rem',
    color: '#7f8c8d',
    textAlign: 'right' as const,
  },
}

export default About