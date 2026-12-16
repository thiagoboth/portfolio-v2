import { motion } from 'framer-motion'
import { Globe, Sparkles, Rocket, Layers } from 'lucide-react'
import './Servicos.css'

const SERVICES = [
  {
    id: 'institucional',
    icon: Globe,
    title: 'Sites Institucionais & B2B',
    description:
      'Para empresas, indústrias e negócios locais que precisam transmitir autoridade, apresentar produtos ou serviços e gerar pedidos de orçamento.',
    idealFor: 'Indústrias, clínicas, escritórios e prestadores de serviço',
  },
  {
    id: 'portfolio',
    icon: Sparkles,
    title: 'Portfólios & Marcas Pessoais',
    description:
      'Páginas autorais com identidade visual forte para mostrar seus projetos com clareza e conquistar clientes mais qualificados.',
    idealFor: 'Arquitetos, designers, fotógrafos e estúdios criativos',
  },
  {
    id: 'landing',
    icon: Rocket,
    title: 'Landing Pages de Conversão',
    description:
      'Páginas rápidas, diretas ao ponto e pensadas para o celular, com foco em levar visitantes direto para o WhatsApp ou formulário.',
    idealFor: 'Campanhas, lançamento de serviços e captação de leads',
  },
  {
    id: 'interativo',
    icon: Layers,
    title: 'Experiências Interativas & Entrega',
    description:
      'Simuladores, catálogos visuais, vídeo e animações sob medida, com toda a parte técnica resolvida: domínio, SSL, SEO e publicação.',
    idealFor: 'Quem quer um site diferenciado sem dor de cabeça técnica',
  },
]

export function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 // Serviços</div>
          <h2 className="section-title">O que eu construo para o seu negócio</h2>
          <p className="section-subtitle">
            Sem templates genéricos ou termos complicados. Você escolhe o objetivo e eu entrego o
            site pronto para gerar contatos.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                className="service-card"
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="service-card__icon">
                  <Icon size={21} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
                <p className="service-card__ideal">
                  <span>Ideal para:</span> {service.idealFor}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
