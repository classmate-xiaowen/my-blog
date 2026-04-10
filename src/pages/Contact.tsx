import React, { useState } from 'react'

const Contact: React.FC = () => {
  // 模拟数据 - 留言列表
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      content: '你的博客很棒，学到了很多东西！',
      date: '2023-10-15 10:30',
      status: 'approved'
    },
    {
      id: 2,
      name: '李四',
      email: 'lisi@example.com',
      content: 'React性能优化的文章写得非常详细，感谢分享！',
      date: '2023-10-10 14:20',
      status: 'approved'
    },
    {
      id: 3,
      name: '王五',
      email: 'wangwu@example.com',
      content: '请问如何使用TypeScript的高级类型？',
      date: '2023-10-05 09:15',
      status: 'approved'
    },
    {
      id: 4,
      name: '赵六',
      email: 'zhaoliu@example.com',
      content: '网站的设计很美观，响应式布局做得很好！',
      date: '2023-09-28 16:45',
      status: 'approved'
    },
    {
      id: 5,
      name: '钱七',
      email: 'qianqi@example.com',
      content: '希望能看到更多关于Node.js的文章。',
      date: '2023-09-20 11:00',
      status: 'approved'
    },
    {
      id: 6,
      name: '孙八',
      email: 'sunba@example.com',
      content: 'CSS Grid布局的文章非常实用，已经应用到我的项目中了。',
      date: '2023-09-15 13:30',
      status: 'approved'
    },
    {
      id: 7,
      name: '周九',
      email: 'zhoujiu@example.com',
      content: 'Git分支管理的最佳实践对我帮助很大，谢谢！',
      date: '2023-09-10 10:15',
      status: 'approved'
    },
    {
      id: 8,
      name: '吴十',
      email: 'wushi@example.com',
      content: 'JavaScript闭包的文章解释得很清楚，终于理解了！',
      date: '2023-09-05 15:20',
      status: 'approved'
    },
    {
      id: 9,
      name: '郑一',
      email: 'zhengyi@example.com',
      content: '网站加载速度很快，性能优化做得不错！',
      date: '2023-08-30 14:00',
      status: 'approved'
    },
    {
      id: 10,
      name: '王二',
      email: 'wanger@example.com',
      content: '期待看到更多关于前端框架的文章。',
      date: '2023-08-25 11:30',
      status: 'approved'
    },
    {
      id: 11,
      name: '陈三',
      email: 'sansan@example.com',
      content: '留言测试',
      date: '2023-08-20 09:45',
      status: 'approved'
    }
  ])

  // 表单状态
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    content: '',
    captcha: ''
  })

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1)
  const messagesPerPage = 10

  // 计算总页数
  const totalPages = Math.ceil(messages.length / messagesPerPage)

  // 获取当前页的留言
  const indexOfLastMessage = currentPage * messagesPerPage
  const indexOfFirstMessage = indexOfLastMessage - messagesPerPage
  const currentMessages = messages.slice(indexOfFirstMessage, indexOfLastMessage)

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 模拟表单提交
    const newMessage = {
      id: messages.length + 1,
      name: formData.name,
      email: formData.email,
      content: formData.content,
      date: new Date().toLocaleString('zh-CN'),
      status: 'approved'
    }
    setMessages(prev => [newMessage, ...prev])
    // 重置表单
    setFormData({ name: '', email: '', content: '', captcha: '' })
    // 显示成功提示
    alert('留言提交成功！')
  }

  // 处理分页
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <section className="section" style={styles.contactSection}>
      <div className="container" style={styles.contactContainer}>
        {/* 留言表单 */}
        <div style={styles.contactFormSection}>
          <h2 className="section-title">联系我</h2>
          <form style={styles.contactForm} onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.formLabel} htmlFor="name">姓名</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                style={styles.formControl}
                placeholder="请输入您的姓名"
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.formLabel} htmlFor="email">邮箱</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                style={styles.formControl}
                placeholder="请输入您的邮箱"
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.formLabel} htmlFor="content">留言内容</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                required
                rows={5}
                style={styles.formControl}
                placeholder="请输入您的留言内容"
              ></textarea>
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.formLabel} htmlFor="captcha">验证码</label>
              <div style={styles.captchaContainer}>
                <input
                  type="text"
                  id="captcha"
                  name="captcha"
                  value={formData.captcha}
                  onChange={handleInputChange}
                  required
                  style={styles.captchaInput}
                  placeholder="请输入验证码"
                />
                <div style={styles.captchaCode}>
                  {Math.random().toString(36).substring(2, 8).toUpperCase()}
                </div>
              </div>
            </div>
            
            <button type="submit" style={styles.submitButton} className="btn btn-primary">
              提交留言
            </button>
          </form>
        </div>
        
        {/* 留言列表 */}
        <div style={styles.messagesSection}>
          <h2 className="section-title">留言列表</h2>
          <div style={styles.messagesList}>
            {currentMessages.map((message) => (
              <div key={message.id} style={styles.messageCard} className="card">
                <div style={styles.messageHeader}>
                  <h3 style={styles.messageName}>{message.name}</h3>
                  <p style={styles.messageDate}>{message.date}</p>
                </div>
                <p style={styles.messageContent}>{message.content}</p>
              </div>
            ))}
          </div>
          
          {/* 分页 */}
          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button
                style={styles.paginationButton}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                上一页
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  style={{
                    ...styles.paginationButton,
                    ...(currentPage === page && styles.paginationButtonActive)
                  }}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
              
              <button
                style={styles.paginationButton}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const styles = {
  contactSection: {
    backgroundColor: '#f9f9f9',
  },
  contactContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
  },
  contactFormSection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  formLabel: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#34495e',
  },
  formControl: {
    padding: '12px',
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
  captchaContainer: {
    display: 'flex',
    gap: '10px',
  },
  captchaInput: {
    flex: 1,
    padding: '12px',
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
  captchaCode: {
    padding: '12px',
    borderRadius: '8px',
    backgroundColor: '#ecf0f1',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#3498db',
    minWidth: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButton: {
    padding: '12px 24px',
    backgroundColor: '#3498db',
    color: 'white',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#2980b9',
      transform: 'translateY(-2px)',
    },
  },
  messagesSection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  messagesList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
    marginBottom: '30px',
  },
  messageCard: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  messageName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#34495e',
    margin: 0,
  },
  messageDate: {
    fontSize: '0.875rem',
    color: '#7f8c8d',
    margin: 0,
  },
  messageContent: {
    fontSize: '0.95rem',
    color: '#333',
    lineHeight: '1.6',
    margin: 0,
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
  },
  paginationButton: {
    padding: '8px 16px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    color: '#333',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#f8f9fa',
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
  paginationButtonActive: {
    backgroundColor: '#3498db',
    color: 'white',
    borderColor: '#3498db',
  },
}

export default Contact