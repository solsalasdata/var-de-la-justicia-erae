import { useLayoutEffect, useState, type FocusEvent } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Prologue from './components/Prologue'
import CaseRelato from './components/CaseRelato'
import Balanza from './components/Balanza'
import Erae from './components/Erae'
import CaseResolution from './components/CaseResolution'
import Limits from './components/Limits'
import Sources from './components/Sources'
import Credits from './components/Credits'
import Footer from './components/Footer'
import Glossary from './components/Glossary'
import { useTranslation } from './i18n'
import { readChecklist, reviewAnchor } from './data/erae-share'

function keepFocusVisible({ target }: FocusEvent) {
  if (!(target instanceof HTMLElement) || !target.matches(':focus-visible') || target.closest(':popover-open')) return
  const top = target.getBoundingClientRect().top
  const clearTop = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
  if (top < clearTop) window.scrollBy({ top: top - clearTop, behavior: 'instant' })
}

export default function App() {
  const t = useTranslation()
  const [checklistFragment, setChecklistFragment] = useState('')
  useLayoutEffect(() => {
    const hash = window.location.hash
    const id = readChecklist(hash) !== null ? reviewAnchor : hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-ink">
        {t('Saltar al contenido')}
      </a>
      <Navbar checklistFragment={checklistFragment} />
      <main id="contenido" tabIndex={-1} onFocus={keepFocusVisible}>
        <Hero />
        <Prologue />
        <CaseRelato />
        <Balanza />
        <Erae onChecklistFragmentChange={setChecklistFragment} />
        <CaseResolution />
        <Limits />
        <Sources />
        <Glossary />
        <Credits />
      </main>
      <Footer />
    </>
  )
}
