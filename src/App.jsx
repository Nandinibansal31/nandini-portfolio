import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'

// Components
import Loader         from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import About          from './components/About'
import Experience     from './components/Experience'
import Projects       from './components/Projects'
import Skills         from './components/Skills'
import Achievements   from './components/Achievements'
import Certifications from './components/Certifications'
import Contact        from './components/Contact'
import Footer         from './components/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [darkMode,  setDarkMode]  = useState(true)

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  return (
    <div className="font-syne bg-dark min-h-screen">
      {/* Page Loader */}
      <AnimatePresence>
        {isLoading && <Loader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* Main content — shown after loader */}
      {!isLoading && (
        <>
          <ScrollProgress />
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Achievements />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
