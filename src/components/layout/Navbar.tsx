import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X, MessageCircle } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import './Navbar.css'

const WHATSAPP_URL =
  'https://wa.me/5517996111461?text=Ol%C3%A1%20Thiago!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20site.'

const NAV_LINKS = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contato', href: '#contato' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['projetos', 'servicos', 'processo', 'contato']
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          <span className="navbar__mark">TB</span>
          <span className="navbar__name">Thiago Botelho</span>
        </a>

        <nav className="navbar__links" aria-label="Navegação principal">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeId === link.href.slice(1) ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Alternar tema"
            id="theme-toggle-btn"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm navbar__cta"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            id="mobile-menu-btn"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile">
          <div className="container navbar__mobile-inner">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary navbar__mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              <MessageCircle size={16} />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
