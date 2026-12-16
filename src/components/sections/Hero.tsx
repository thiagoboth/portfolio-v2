import { motion } from 'framer-motion'
import { ArrowDownRight, MessageCircle, CheckCircle2 } from 'lucide-react'
import './Hero.css'

const WHATSAPP_URL =
  'https://wa.me/5517996111461?text=Ol%C3%A1%20Thiago!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20um%20site.'

const PROOF_ITEMS = [
  { value: '8+ anos', label: 'de experiência em desenvolvimento web' },
  { value: '100% sob medida', label: 'design exclusivo para cada negócio' },
  { value: 'Entrega completa', label: 'layout, código, domínio, SSL e deploy' },
]

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__status">
            <span className="hero__status-dot" />
            <span>Disponível para projetos freelance</span>
          </div>

          <h1 className="hero__title">
            Sites sob medida que transformam{' '}
            <span className="hero__title-accent">visitantes em clientes.</span>
          </h1>

          <p className="hero__subtitle">
            Desenvolvo sites institucionais, portfólios e landing pages de alta conversão, do
            design à publicação no ar, com visual marcante, velocidade no celular e foco em gerar
            contatos reais para o seu negócio.
          </p>

          <div className="hero__actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              id="hero-cta-whatsapp"
            >
              <MessageCircle size={18} />
              Pedir orçamento no WhatsApp
            </a>
            <a href="#projetos" className="btn btn--secondary" id="hero-cta-projetos">
              Ver projetos publicados
              <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="hero__reassurance">
            <CheckCircle2 size={15} />
            <span>Primeira conversa sem compromisso · resposta em até 24h</span>
          </div>
        </motion.div>

        <motion.div
          className="hero__proof"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {PROOF_ITEMS.map(item => (
            <div key={item.value} className="hero__proof-item">
              <strong className="hero__proof-value">{item.value}</strong>
              <span className="hero__proof-label">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
