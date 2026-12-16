import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Projetos } from './components/sections/Projetos'
import { Servicos } from './components/sections/Servicos'
import { Processo } from './components/sections/Processo'
import { Contato } from './components/sections/Contato'
import { useScrollProgress } from './hooks/useScrollProgress'

export default function App() {
  useScrollProgress()

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Projetos />
        <Servicos />
        <Processo />
        <Contato />
      </main>
    </>
  )
}
