import { motion } from 'framer-motion'
import './Processo.css'

const STEPS = [
  {
    number: '01',
    title: 'Conversa inicial',
    description:
      'Conversamos rapidamente pelo WhatsApp para entender seu negócio, objetivos e referências. Você recebe uma proposta clara de prazo e valor.',
  },
  {
    number: '02',
    title: 'Design & Desenvolvimento',
    description:
      'Crio o visual sob medida e desenvolvo o site com código limpo, foco no celular e acompanhamento em tempo real em um link de preview.',
  },
  {
    number: '03',
    title: 'Publicação & Suporte',
    description:
      'Configuro seu domínio, certificado SSL e coloco tudo no ar pronto para receber clientes, com suporte incluído após o lançamento.',
  },
]

export function Processo() {
  return (
    <section className="section section--alt" id="processo">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">03 // Como funciona</div>
          <h2 className="section-title">Simples e direto, do briefing ao site no ar</h2>
          <p className="section-subtitle">
            Você fala diretamente com quem projeta e programa o seu site, sem burocracia de agência
            e com transparência em cada etapa.
          </p>
        </div>

        <div className="process-grid">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              className="process-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="process-card__num mono">{step.number}</span>
              <h3 className="process-card__title">{step.title}</h3>
              <p className="process-card__desc">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="about-strip">
          <div className="about-strip__avatar" aria-hidden="true">TB</div>
          <div className="about-strip__body">
            <h3>Quem vai cuidar do seu projeto</h3>
            <p>
              Sou <strong>Thiago Botelho</strong>, desenvolvedor web com mais de 8 anos de
              experiência. Atuo como freelancer construindo sites rápidos, claros e sob medida para
              empresas e profissionais que querem profissionalizar sua presença digital e gerar mais
              clientes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
