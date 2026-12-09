import Nav from './components/Nav'
import Selected from './components/Selected'
import Work from './components/Work'
import Experience from './components/Experience'
import About from './components/About'
import Education from './components/Education'
import Tech from './components/Tech'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-dvh bg-bg text-ink">
      <Nav />
      <main>
        <Selected />
        <Work />
        <Experience />
        <About />
        <Education />
        <Tech />
      </main>
      <Footer />
    </div>
  )
}
