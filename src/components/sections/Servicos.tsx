import { useState, useEffect } from 'react'
import { motion, MotionValue } from 'framer-motion'
import { Globe, Sparkles, Rocket, Layers } from 'lucide-react'
import { TypewriterTextTime } from '../animations/TypewriterTextTime'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { useSectionTransition } from '../../hooks/useSectionTransition'
import './Servicos.css'

const SERVICES = [
  {
    id: 'institucional',
    icon: Globe,
    title: 'Sites Institucionais',
    description: 'Para empresas e indústrias que precisam transmitir autoridade, apresentar produtos ou serviços e gerar pedidos de orçamento.',
    tags: ['Design Sob Medida', 'Catálogos', 'SEO'],
    color: '#7c6cf0',
  },
  {
    id: 'portfolio',
    icon: Sparkles,
    title: 'Portfólios & Marcas Pessoais',
    description: 'Páginas autorais para arquitetos, profissionais liberais e estúdios mostrarem seu trabalho com elegância e fecharem clientes.',
    tags: ['Identidade Visual', 'Editorial', 'Animações'],
    color: '#00d9ff',
  },
  {
    id: 'landing',
    icon: Rocket,
    title: 'Landing Pages de Conversão',
    description: 'Páginas rápidas e estratégicas pensadas para transformar visitantes em contatos reais pelo WhatsApp ou formulário.',
    tags: ['WhatsApp CTA', 'Alta Conversão', 'Mobile-First'],
    color: '#34d399',
  },
  {
    id: 'interativo',
    icon: Layers,
    title: 'Experiências Interativas & Entrega',
    description: 'Simuladores, vídeo e scrollytelling aliados a toda a entrega técnica: performance, domínio, SSL e publicação no ar.',
    tags: ['Interatividade', 'Domínio & SSL', 'Deploy'],
    color: '#f472b6',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.15 + i * 0.06 },
  }),
}

export function Servicos({ scrollYProgress: _scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const { opacity: wrapperOpacity, y: wrapperY, pointerEvents: wrapperPointerEvents, zIndex: wrapperZIndex, visibility: wrapperVisibility } = useSectionTransition('servicos')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (wrapperOpacity >= 0.55 && !isLoaded) setIsLoaded(true)
    else if (wrapperOpacity <= 0.05 && isLoaded) setIsLoaded(false)
  }, [wrapperOpacity, isLoaded])

  const { ref: scrollRef, y: scrollY } = useSectionScroll('servicos')

  return (
    <motion.section
      className="servicos section"
      id="servicos"
      data-section="servicos"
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
            Serviços Freelance
          </motion.div>

          <div className="servicos__header">
            <h2 className="servicos__title">
              <TypewriterTextTime text="Sites que" start={isLoaded} hideCursorOnDone speed={20} />
              {' '}
              <motion.span
                className="gradient-text"
                initial={{ opacity: 0 }}
                animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
              >
                convertem
              </motion.span>
              <br />
              <TypewriterTextTime text="em clientes reais" start={isLoaded} hideCursorOnDone speed={20} />
            </h2>

            <motion.p
              className="servicos__subtitle"
              initial="hidden"
              animate={isLoaded ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.15 } },
              }}
            >
              Crio sites profissionais sob medida — do visual à publicação — para empresas e profissionais se destacarem online.
            </motion.p>
          </div>

          <div className="servicos__grid">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                custom={i}
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
                variants={cardVariants}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}

function ServiceCard({ service }: { service: typeof SERVICES[0] }) {
  const Icon = service.icon

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`)
  }

  return (
    <div
      className="service-card glass-card"
      onMouseMove={handleMouseMove}
      style={{ '--service-color': service.color } as React.CSSProperties}
      id={`service-card-${service.id}`}
    >
      <div className="service-card__spotlight" />

      <div className="service-card__icon-wrap">
        <Icon size={22} />
      </div>

      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>

      <div className="service-card__tags">
        {service.tags.map(tag => (
          <span key={tag} className="service-tag">{tag}</span>
        ))}
      </div>
    </div>
  )
}
