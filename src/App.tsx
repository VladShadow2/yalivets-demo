import { Cottage } from './components/Cottage'
import { Directions } from './components/Directions'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Inquiry } from './components/Inquiry'

export function App() {
  return (
    <>
      <a className="skip" href="#hero">
        До вмісту
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Cottage />
        <Gallery />
        <Directions />
        <Inquiry />
      </main>
      <Footer />
    </>
  )
}
