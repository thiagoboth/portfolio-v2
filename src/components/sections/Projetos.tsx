import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight, Check } from 'lucide-react'
import './Projetos.css'

interface ProjectItem {
  id: string
  index: string
  name: string
  category: string
  summary: string
  highlights: string[]
  tags: string[]
  url: string
  domainLabel: string
  theme: 'blueprint' | 'editorial'
  previewEyebrow: string
  previewHeadline: string
  previewMetrics: string[]
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'sertec-metalworks',
    index: '01',
    name: 'SER TEC Metal Works',
    category: 'Site Institucional & Catálogo B2B',
    summary:
      'Site industrial sob medida para fabricante de arquivos deslizantes com 27 anos de mercado. Estruturado para demonstrar economia real de espaço e gerar pedidos de orçamento qualificados.',
    highlights: [
      'Simulador interativo de economia de espaço em planta baixa',
      'Catálogo técnico com 6 modelos, vídeo em operação e comparativo',
      'Formulário de orçamento estruturado e SEO técnico completo',
    ],
    tags: ['Astro', 'Tailwind CSS', 'Simulador Interativo', 'B2B'],
    url: 'https://thiagobotelhodev.com.br/sertecmetalworks',
    domainLabel: 'thiagobotelhodev.com.br/sertecmetalworks',
    theme: 'blueprint',
    previewEyebrow: 'ST-LINE // ARQUIVOS DESLIZANTES',
    previewHeadline: 'SER TEC Metal Works',
    previewMetrics: ['Até 50% de espaço', '6 modelos', '27 anos'],
  },
  {
    id: 'gabriella-portfolio',
    index: '02',
    name: 'Studio GÁB.E (Interiores)',
    category: 'Portfólio & Experiência Interativa',
    summary:
      'Portfólio autoral para estúdio de design de interiores com estética modernista brasileira. Pensado para encantar na primeira dobra e converter visitantes direto no WhatsApp.',
    highlights: [
      'Abertura em vídeo 4K guiada pelo scroll (scrollytelling)',
      'Transformação interativa de planta baixa para planta humanizada',
      'Identidade editorial tátil e conversão direta via WhatsApp',
    ],
    tags: ['React', 'Tailwind CSS', 'Scrollytelling 4K', 'WhatsApp CTA'],
    url: 'https://thiagobotelhodev.com.br/gabriella-portfolio',
    domainLabel: 'thiagobotelhodev.com.br/gabriella-portfolio',
    theme: 'editorial',
    previewEyebrow: 'DESIGN DE INTERIORES · SP',
    previewHeadline: 'Studio GÁB.E',
    previewMetrics: ['Vídeo 4K', 'Planta interativa', 'WhatsApp direto'],
  },
]

export function Projetos() {
  return (
    <section className="section section--alt" id="projetos">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">01 // Projetos em produção</div>
          <h2 className="section-title">Trabalhos reais que já estão no ar</h2>
          <p className="section-subtitle">
            Cada projeto é pensado do zero para o perfil do cliente. Clique em qualquer um para
            navegar pela versão publicada.
          </p>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              className={`case-card ${i % 2 === 1 ? 'case-card--reverse' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Clickable stylized preview */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`case-preview case-preview--${project.theme}`}
                aria-label={`Abrir ${project.name} em nova aba`}
              >
                <div className="case-preview__bar">
                  <div className="case-preview__dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="case-preview__url mono">{project.domainLabel}</span>
                  <ArrowUpRight size={14} className="case-preview__ext" />
                </div>

                <div className="case-preview__canvas">
                  <span className="case-preview__eyebrow mono">{project.previewEyebrow}</span>
                  <h3 className="case-preview__headline">{project.previewHeadline}</h3>
                  <div className="case-preview__metrics">
                    {project.previewMetrics.map(metric => (
                      <span key={metric} className="case-preview__metric">
                        {metric}
                      </span>
                    ))}
                  </div>
                  <span className="case-preview__cta">
                    Abrir site ao vivo <ExternalLink size={13} />
                  </span>
                </div>
              </a>

              {/* Project info */}
              <div className="case-info">
                <div className="case-info__meta">
                  <span className="case-info__index mono">{project.index}</span>
                  <span className="case-info__category">{project.category}</span>
                </div>

                <h3 className="case-info__title">{project.name}</h3>
                <p className="case-info__summary">{project.summary}</p>

                <ul className="case-info__highlights">
                  {project.highlights.map(item => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="case-info__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="case-tag mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="case-info__actions">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    id={`project-demo-${project.id}`}
                  >
                    <ExternalLink size={16} />
                    Visitar site ao vivo
                  </a>
                  <a href="#contato" className="btn btn--secondary">
                    Quero um site assim
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
