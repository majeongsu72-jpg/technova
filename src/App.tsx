import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { BuiltWith } from './sections/BuiltWith'
import { DeepDives } from './sections/DeepDives'
import { Glossary } from './sections/Glossary'
import { Hero } from './sections/Hero'
import { TechGrid } from './sections/TechGrid'
import { Timeline } from './sections/Timeline'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechGrid />
        <DeepDives />
        <Timeline />
        <Glossary />
        <BuiltWith />
      </main>
      <Footer />
    </>
  )
}

export default App
