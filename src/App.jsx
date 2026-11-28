import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Cta from './components/Cta'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CallBar from './components/CallBar'

export default function App() {
  return (
    <>
      <a
        href="#ypiresies"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-deep focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Μετάβαση στο περιεχόμενο
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <div className="h-[68px] md:hidden" aria-hidden="true" />
      <CallBar />
    </>
  )
}
