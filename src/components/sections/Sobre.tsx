import { useState, useEffect } from 'react'
import { motion, MotionValue } from 'framer-motion'
import { TypewriterTextTime } from '../animations/TypewriterTextTime'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { useSectionTransition } from '../../hooks/useSectionTransition'
import './Sobre.css'

const BIO_FULL = `Crio sites sob medida que unem visual marcante, velocidade e clareza para transformar visitantes em clientes. Com mais de 8 anos de experiência em desenvolvimento web, cuido do projeto de ponta a ponta — do design à publicação no ar.`

const PILLARS = [
  { title: 'Design Sob Medida', desc: 'Visual pensado para a identidade da sua marca, sem templates genéricos.' },
  { title: 'Foco em Conversão', desc: 'Estrutura clara para gerar contatos reais via WhatsApp ou orçamento.' },
  { title: 'Entrega Completa', desc: 'Rápido no celular, otimizado para o Google e publicado com domínio e SSL.' },
]

const TAGS = ['Sites Institucionais', 'Portfólios', 'Landing Pages', 'Interatividade', 'SEO & Deploy']

export function Sobre({ scrollYProgress: _scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const TITLE_TEXT = 'Design meets Technology'

  const { opacity: wrapperOpacity, y: wrapperY, pointerEvents: wrapperPointerEvents, zIndex: wrapperZIndex, visibility: wrapperVisibility } = useSectionTransition('sobre')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (wrapperOpacity >= 0.55 && !isLoaded) {
      setIsLoaded(true)
    } else if (wrapperOpacity <= 0.05 && isLoaded) {
      setIsLoaded(false)
    }
  }, [wrapperOpacity, isLoaded])

  const { ref: scrollRef, y: scrollY } = useSectionScroll('sobre')

  return (
    <motion.section
      className="sobre section"
      id="sobre"
      data-section="sobre"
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
          <motion.div
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 0, y: -16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="section-label"
          >
            Sobre mim
          </motion.div>

          <div className="sobre__grid">
            {/* Left: Avatar + Stats */}
            <motion.div
              className="sobre__image-wrap"
              initial="hidden"
              animate={isLoaded ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.45 } },
              }}
            >
              <div className="sobre__avatar">
                <div className="sobre__avatar-inner">
                  <span className="sobre__initials">TB</span>
                </div>
                <div className="sobre__avatar-ring" />
                <div className="sobre__avatar-badge">
                  <span>8+</span>
                  <small>anos</small>
                </div>
              </div>

              <div className="sobre__stats">
                {[
                  { value: '100%', label: 'Sob medida' },
                  { value: 'Full', label: 'Entrega' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="stat-card glass-card"
                    initial="hidden"
                    animate={isLoaded ? 'visible' : 'hidden'}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.15 + i * 0.08 } },
                    }}
                  >
                    <span className="stat-card__value gradient-text">{stat.value}</span>
                    <span className="stat-card__label">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Concise Bio + Value Pillars */}
            <div className="sobre__text">
              <h2 className="sobre__heading">
                <TypewriterTextTime
                  text={TITLE_TEXT}
                  start={isLoaded}
                  hideCursorOnDone
                  speed={20}
                />
              </h2>

              <motion.p
                className="sobre__bio"
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.1 } },
                }}
              >
                {BIO_FULL}
              </motion.p>

              <div className="sobre__pillars">
                {PILLARS.map((pillar, i) => (
                  <motion.div
                    key={pillar.title}
                    className="pillar-card glass-card"
                    initial="hidden"
                    animate={isLoaded ? 'visible' : 'hidden'}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 + i * 0.07 } },
                    }}
                  >
                    <h3 className="pillar-card__title">{pillar.title}</h3>
                    <p className="pillar-card__desc">{pillar.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="sobre__tags">
                {TAGS.map((tag, i) => (
                  <motion.span
                    key={tag}
                    className="tag"
                    initial="hidden"
                    animate={isLoaded ? 'visible' : 'hidden'}
                    variants={{
                      hidden: { opacity: 0, scale: 0.9 },
                      visible: { opacity: 1, scale: 1, transition: { duration: 0.3, delay: 0.35 + i * 0.04 } },
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
