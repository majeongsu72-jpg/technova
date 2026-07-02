import { useState } from 'react'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { BuiltWith } from './sections/BuiltWith'
import { DeepDives } from './sections/DeepDives'
import { Glossary } from './sections/Glossary'
import { Hero } from './sections/Hero'
import { TechGrid } from './sections/TechGrid'
import { Timeline } from './sections/Timeline'

function App() {
  // 프리로더(0→100 카운터)가 끝나면 히어로 등장 애니메이션 시작
  const [started, setStarted] = useState(false)

  return (
    <>
      <Preloader onDone={() => setStarted(true)} />
      <Cursor />
      <Navbar />
      <main>
        <Hero started={started} />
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
