import { useState } from 'react'
import { Mail, MessageCircle, Linkedin, Send, CheckCircle2, ArrowUp, ArrowUpRight } from 'lucide-react'
import './Contato.css'

const WHATSAPP_NUMBER = '5517996111461'

export function Contato() {
  const [name, setName] = useState('')
  const [projectType, setProjectType] = useState('Site Institucional')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedMessage = message.trim()
    const projectLine =
      projectType === 'Outro projeto web'
        ? 'Eu quero montar um projeto.'
        : `Eu quero um projeto de ${projectType}.`
    const text = `Olá, eu me chamo ${trimmedName}. ${projectLine}\n\n${trimmedMessage}`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section className="section contato" id="contato">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 // Contato</div>
          <h2 className="section-title">Vamos tirar o seu site do papel?</h2>
          <p className="section-subtitle">
            Chame direto no WhatsApp ou preencha o resumo ao lado. A primeira conversa é sem
            compromisso e respondo em até 24 horas.
          </p>
        </div>

        <div className="contato__grid">
          {/* Direct channels */}
          <div className="contato__channels">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá Thiago! Vim pelo seu portfólio e gostaria de conversar sobre um site.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card channel-card--primary"
              id="phone-contact"
            >
              <div className="channel-card__icon">
                <MessageCircle size={20} />
              </div>
              <div>
                <span className="channel-card__label">WhatsApp (mais rápido)</span>
                <strong className="channel-card__value">+55 (17) 99611-1461</strong>
              </div>
            </a>

            <a
              href="mailto:thiagobotelho.dev@gmail.com"
              className="channel-card"
              id="email-contact"
            >
              <div className="channel-card__icon">
                <Mail size={20} />
              </div>
              <div>
                <span className="channel-card__label">E-mail</span>
                <strong className="channel-card__value">thiagobotelho.dev@gmail.com</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/thiago-botelho-6a255b205/"
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
              id="linkedin-contact"
            >
              <div className="channel-card__icon">
                <Linkedin size={20} />
              </div>
              <div>
                <span className="channel-card__label">LinkedIn</span>
                <strong className="channel-card__value">thiago-botelho</strong>
              </div>
            </a>
          </div>

          {/* Quick brief form → opens WhatsApp pre-filled */}
          <div className="contato__form-wrap">
            {sent ? (
              <div className="form-done">
                <CheckCircle2 size={40} className="form-done__icon" />
                <h3>Mensagem pronta no WhatsApp</h3>
                <p>
                  Abri o WhatsApp com os dados do seu projeto preenchidos. Se preferir, também
                  pode enviar outra mensagem abaixo.
                </p>
                <button type="button" className="btn btn--secondary" onClick={() => setSent(false)}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contato__form" id="contact-form">
                <div className="field">
                  <label htmlFor="contact-name">Seu nome</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Ex.: Ana Paula"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-type">Tipo de projeto</label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={e => setProjectType(e.target.value)}
                  >
                    <option value="Site Institucional">Site Institucional</option>
                    <option value="Portfólio / Marca Pessoal">Portfólio / Marca Pessoal</option>
                    <option value="Landing Page de Conversão">Landing Page de Conversão</option>
                    <option value="Outro projeto web">Outro projeto web</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Conte brevemente sobre o seu projeto</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Qual é o seu negócio e o que você gostaria que o site fizesse?"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn--primary contato__submit" id="contact-submit">
                  <Send size={16} />
                  Enviar resumo pelo WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="site-footer">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <a href="#hero" className="site-footer__logo">
                <span className="site-footer__mark">TB</span>
                <span className="site-footer__name">Thiago Botelho</span>
              </a>
              <p className="site-footer__tagline">
                Sites sob medida, portfólios e landing pages focados em clareza, velocidade e
                geração de clientes.
              </p>
              <div className="site-footer__status">
                <span className="site-footer__status-dot" />
                <span>Disponível para projetos freelance</span>
              </div>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__heading">Navegação</h4>
              <ul className="site-footer__list">
                <li><a href="#hero">Início</a></li>
                <li><a href="#projetos">Projetos</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#processo">Processo</a></li>
                <li><a href="#contato">Contato</a></li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__heading">Projetos no ar</h4>
              <ul className="site-footer__list">
                <li>
                  <a
                    href="https://thiagobotelhodev.com.br/sertecmetalworks"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SER TEC Metal Works <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://thiagobotelhodev.com.br/gabriella-portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Studio GÁB.E <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__heading">Contato direto</h4>
              <ul className="site-footer__list">
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá Thiago! Vim pelo seu portfólio e gostaria de conversar sobre um site.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href="mailto:thiagobotelho.dev@gmail.com">
                    thiagobotelho.dev@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/thiago-botelho-6a255b205/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer__bottom">
            <span className="site-footer__copy mono">
              © 2026 Thiago Botelho. Atendimento online em todo o Brasil.
            </span>
            <a href="#hero" className="site-footer__top" id="back-to-top">
              <ArrowUp size={15} />
              Voltar ao topo
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
