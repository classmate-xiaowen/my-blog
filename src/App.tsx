
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Works from './pages/Works'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        {/* 首页部分 */}
        <section id="home">
          <Home />
        </section>
        
        {/* 关于我部分 */}
        <section id="about">
          <About />
        </section>
        
        {/* 项目部分 */}
        <section id="projects">
          <Projects />
        </section>
        
        {/* 作品部分 */}
        <section id="works">
          <Works />
        </section>
        
        {/* 博客部分 */}
        <section id="blog">
          <Blog />
        </section>
        
        {/* 联系我部分 */}
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App