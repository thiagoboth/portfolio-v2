import { useState, useEffect } from 'react'
import { motion, AnimatePresence, MotionValue } from 'framer-motion'
import { ExternalLink, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { TypewriterTextTime } from '../animations/TypewriterTextTime'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { useSectionTransition } from '../../hooks/useSectionTransition'
import { useScrollStore } from '../../store/scrollStore'
import './Projetos.css'

const PROJECTS = [
  {
    id: 'sertec-metalworks',
    title: 'SER TEC Metal Works',
    category: 'Site Institucional & Catálogo B2B',
    description: 'Site industrial sob medida para fabricante de arquivos deslizantes com 27 anos de mercado. Inclui simulador interativo de economia de espaço, catálogo técnico de modelos, vídeo demonstrativo, comparativo técnico, FAQ e formulário de orçamento.',
    tech: ['Astro', 'Tailwind CSS', 'Simulador Interativo', 'SEO Técnico'],
    year: 'Em produção',
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg, #0c1e35 0%, #0284c7 100%)',
    mockupBg: '#0c1e35',
    demoUrl: 'https://thiagobotelhodev.com.br/sertecmetalworks',
    domainLabel: 'thiagobotelhodev.com.br/sertecmetalworks',
  },
  {
    id: 'gabriella-portfolio',
    title: 'Studio GÁB.E — Interiores',
    category: 'Portfólio & Experiência Interativa',
    description: 'Portfólio editorial e imersivo para estúdio de design de interiores com estética modernista brasileira. Conta com abertura em vídeo 4K guiada pelo scroll, transformação interativa de planta baixa para planta humanizada e conversão direta via WhatsApp.',
    tech: ['React', 'Tailwind CSS', 'Scrollytelling', 'WhatsApp CTA'],
    year: 'Em produção',
    color: '#d97757',
    gradient: 'linear-gradient(135deg, #9E472A 0%, #2c1e16 100%)',
    mockupBg: '#241811',
    demoUrl: 'https://thiagobotelhodev.com.br/gabriella-portfolio',
    domainLabel: 'thiagobotelhodev.com.br/gabriella-portfolio',
  },
]

export function Projetos({ scrollYProgress: _scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const project = PROJECTS[activeIndex]
  const sections = useScrollStore(s => s.sections)

  const navigate = (dir: number) => {
    setDirection(dir)
    setActiveIndex(prev => (prev + dir + PROJECTS.length) % PROJECTS.length)
  }

  const scrollToContact = () => {
    const targetScroll = sections.find(s => s.id === 'contato')?.top ?? 0
    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number, opts: object) => void } }).lenis
    if (lenis) {
      lenis.scrollTo(targetScroll, {
        duration: 0.9,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      })
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' })
    }
  }

  const { opacity: wrapperOpacity, y: wrapperY, pointerEvents: wrapperPointerEvents, zIndex: wrapperZIndex, visibility: wrapperVisibility } = useSectionTransition('projetos')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (wrapperOpacity >= 0.55 && !isLoaded) setIsLoaded(true)
    else if (wrapperOpacity <= 0.05 && isLoaded) setIsLoaded(false)
  }, [wrapperOpacity, isLoaded])

  const { ref: scrollRef, y: scrollY } = useSectionScroll('projetos')

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '60%' : '-60%',
      opacity: 0,
      scale: 0.95,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? '-60%' : '60%',
      opacity: 0,
      scale: 0.95,
    }),
  }

  return (
    <motion.section
      className="projetos section"
      id="projetos"
      data-section="projetos"
      style={{
        position: 'absolute',
        inset: 0,
        opacity: wrapperOpacity,
        y: wrapperY,
        pointerEvents: wrapperPointerEvents,
        zIndex: wrapperZIndex,
        visibility: wrapperVisibility,
      }}
    >
      <motion.div ref={scrollRef} style={{ y: scrollY, width: '100%' }}>
        <div className="container">
          <div className="projetos__header">
            <motion.div
              initial="hidden"
              animate={isLoaded ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="section-label"
            >
              Portfólio
            </motion.div>
            <h2 className="projetos__title">
              <TypewriterTextTime text="Projetos que" start={isLoaded} hideCursorOnDone speed={30} />
              {' '}
              <motion.span
                className="gradient-text"
                initial={{ opacity: 0 }}
                animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                falam
              </motion.span>
              <br />
              <TypewriterTextTime text="por si mesmos" start={isLoaded} hideCursorOnDone speed={30} />
            </h2>
          </div>

          {/* Project counter */}
          <motion.div
            className="projetos__counter"
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
            }}
          >
            <span className="counter-current mono">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <div className="counter-bar">
              <motion.div
                className="counter-bar__fill"
                animate={{ scaleX: (activeIndex + 1) / PROJECTS.length }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
            <span className="counter-total mono">{String(PROJECTS.length).padStart(2, '0')}</span>
          </motion.div>

          {/* Main project display */}
          <motion.div
            className="projetos__display"
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="project-card"
              >
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__visual project-card__visual-link"
                  style={{ background: project.mockupBg }}
                  aria-label={`Abrir ${project.title} em nova aba`}
                >
                  {/* Animated mockup */}
                  <div className="project-mockup">
                    <div className="mockup-browser">
                      <div className="mockup-browser__bar">
                        <div className="mockup-dots">
                          <span style={{ background: '#ff5f57' }} />
                          <span style={{ background: '#ffbe2e' }} />
                          <span style={{ background: '#28ca42' }} />
                        </div>
                        <span className="mockup-browser__url mono">{project.domainLabel}</span>
                      </div>
                      <div
                        className="mockup-browser__screen"
                        style={{ background: `linear-gradient(135deg, ${project.mockupBg}, ${project.color}30)` }}
                      >
                        <div className="mockup-content">
                          <div className="mockup-sidebar" style={{ background: `${project.color}20` }}>
                            {[1,2,3,4].map(i => (
                              <div key={i} className="mockup-nav-item" style={{ background: i === 1 ? `${project.color}50` : `${project.color}15` }} />
                            ))}
                          </div>
                          <div className="mockup-main">
                            <div className="mockup-header-bar" style={{ background: `${project.color}25` }} />
                            {[1,2,3].map(i => (
                              <div key={i} className="mockup-card-row">
                                <div className="mockup-mini-card" style={{ background: `${project.color}20`, border: `1px solid ${project.color}30` }}>
                                  <div className="mockup-mini-dot" style={{ background: project.color }} />
                                  <div className="mockup-mini-line" />
                                  <div className="mockup-mini-line short" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Gradient overlay */}
                  <div
                    className="project-card__glow"
                    style={{ background: `radial-gradient(circle at 70% 50%, ${project.color}30, transparent 70%)` }}
                  />
                </a>

                <div className="project-card__info">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year mono">{project.year}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map(t => (
                      <span key={t} className="project-tech-tag" style={{ borderColor: `${project.color}40`, color: project.color }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      id={`project-demo-${project.id}`}
                    >
                      <ExternalLink size={16} />
                      Visitar Site
                    </a>
                    <button
                      type="button"
                      className="btn-ghost"
                      id={`project-quote-${project.id}`}
                      onClick={scrollToContact}
                    >
                      <MessageCircle size={16} />
                      Quero um site assim
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="projetos__nav">
              <button
                className="nav-btn"
                onClick={() => navigate(-1)}
                id="project-prev"
                aria-label="Projeto anterior"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                className="nav-btn"
                onClick={() => navigate(1)}
                id="project-next"
                aria-label="Próximo projeto"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </motion.div>

          {/* Thumbnails */}
          <motion.div
            className="projetos__thumbs"
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
            }}
          >
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                className={`thumb ${i === activeIndex ? 'thumb--active' : ''}`}
                onClick={() => { setDirection(i > activeIndex ? 1 : -1); setActiveIndex(i) }}
                id={`project-thumb-${p.id}`}
                style={{ '--thumb-color': p.color } as React.CSSProperties}
              >
                <span className="thumb__dot" />
                <span className="thumb__label">{p.title}</span>
              </button>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  )
}
