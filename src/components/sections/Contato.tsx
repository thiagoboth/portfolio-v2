import { useRef, useState, useEffect } from 'react'
import { motion, MotionValue } from 'framer-motion'
import { Mail, Phone, Linkedin, Send, CheckCircle } from 'lucide-react'
import { TypewriterTextTime } from '../animations/TypewriterTextTime'
import { useSectionScroll } from '../../hooks/useSectionScroll'
import { useSectionTransition } from '../../hooks/useSectionTransition'
import './Contato.css'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

const FIELD_ORDER = ['name', 'email', 'subject', 'message'] as const

export function Contato({ scrollYProgress: _scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [focused, setFocused] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSubmitted(true)
  }

  const CONTACT_INFO = [
    {
      id: 'email-contact',
      icon: Mail,
      label: 'Email',
      value: 'thiagobotelho.dev@gmail.com',
      href: 'mailto:thiagobotelho.dev@gmail.com',
    },
    {
      id: 'phone-contact',
      icon: Phone,
      label: 'WhatsApp',
      value: '+55 (17) 99611-1461',
      href: 'https://wa.me/5517996111461',
    },
    {
      id: 'linkedin-contact',
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'thiago-botelho',
      href: 'https://www.linkedin.com/in/thiago-botelho-6a255b205/',
    },
  ]

  const { opacity: wrapperOpacity, y: wrapperY, pointerEvents: wrapperPointerEvents, zIndex: wrapperZIndex, visibility: wrapperVisibility } = useSectionTransition('contato')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (wrapperOpacity >= 0.55 && !isLoaded) setIsLoaded(true)
    else if (wrapperOpacity <= 0.05 && isLoaded) setIsLoaded(false)
  }, [wrapperOpacity, isLoaded])

  const { ref: scrollRef, y: scrollY } = useSectionScroll('contato')

  return (
    <motion.section
      className="contato section"
      id="contato"
      data-section="contato"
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
      {/* Animated background mesh */}
      <div className="contato__mesh" aria-hidden="true" style={{ pointerEvents: 'none' }}>
        <div className="mesh-blob mesh-blob--1" />
        <div className="mesh-blob mesh-blob--2" />
        <div className="mesh-blob mesh-blob--3" />
      </div>

      <motion.div ref={scrollRef} style={{ y: scrollY, width: '100%' }}>
        <div className="container">
          <div>
            <motion.div
              initial="hidden"
              animate={isLoaded ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="section-label"
            >
              Vamos conversar
            </motion.div>

            <h2 className="contato__title">
              <TypewriterTextTime text="Pronto para transformar" start={isLoaded} hideCursorOnDone speed={20} />
              <br />
              <motion.span
                className="gradient-text"
                initial={{ opacity: 0 }}
                animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
              >
                sua ideia em realidade?
              </motion.span>
            </h2>

            <motion.p
              className="contato__subtitle"
              initial="hidden"
              animate={isLoaded ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.15 } },
              }}
            >
              Me conte sobre o seu projeto pelo WhatsApp ou formulário abaixo. Respondo em até 24 horas.
            </motion.p>

            <div className="contato__grid">
              {/* Contact Info */}
              <motion.div
                className="contato__info"
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } },
                }}
              >
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.id}
                      id={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item glass-card"
                    >
                      <div className="contact-item__icon">
                        <Icon size={20} />
                      </div>
                      <div>
                        <span className="contact-item__label">{item.label}</span>
                        <span className="contact-item__value">{item.value}</span>
                      </div>
                    </a>
                  )
                })}

                {/* Availability badge */}
                <div className="availability">
                  <span className="availability__dot" />
                  <span>Disponível para novos projetos</span>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
                }}
              >
                {submitted ? (
                  <div className="form-success">
                    <CheckCircle size={56} className="form-success__icon" />
                    <h3>Mensagem enviada!</h3>
                    <p>Obrigado pelo contato, Thiago responderá em breve.</p>
                    <button className="btn-ghost" onClick={() => setSubmitted(false)}>
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="contato__form" id="contact-form">
                    {FIELD_ORDER.map((field, idx) => (
                      <motion.div
                        key={field}
                        className={`form-field ${focused === field ? 'form-field--focused' : ''} ${formData[field] ? 'form-field--filled' : ''}`}
                        initial="hidden"
                        animate={isLoaded ? 'visible' : 'hidden'}
                        variants={{
                          hidden: { opacity: 0, x: 30 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 + idx * 0.08 } },
                        }}
                      >
                        <label className="form-label" htmlFor={`contact-${field}`}>
                          {field === 'name' ? 'Seu nome' :
                           field === 'email' ? 'E-mail' :
                           field === 'subject' ? 'Assunto' : 'Mensagem'}
                        </label>

                        {field === 'message' ? (
                          <textarea
                            id={`contact-${field}`}
                            name={field}
                            rows={5}
                            className="form-input form-textarea"
                            value={formData[field]}
                            onChange={handleChange}
                            onFocus={() => setFocused(field)}
                            onBlur={() => setFocused(null)}
                            required
                          />
                        ) : (
                          <input
                            id={`contact-${field}`}
                            type={field === 'email' ? 'email' : 'text'}
                            name={field}
                            className="form-input"
                            value={formData[field]}
                            onChange={handleChange}
                            onFocus={() => setFocused(field)}
                            onBlur={() => setFocused(null)}
                            required
                          />
                        )}
                        <div className="form-field__border" />
                      </motion.div>
                    ))}

                    <motion.button
                      type="submit"
                      className="btn-primary form-submit"
                      id="contact-submit"
                      disabled={sending}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {sending ? (
                        <>
                          <span className="spinner" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Enviar Mensagem
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>

          {/* Footer */}
          <div className="footer">
            <div className="container footer__inner">
              <span className="footer__copy mono">
                © 2025 Thiago Botelho. Feito com ♥ e muito café.
              </span>
              <span className="footer__back">
                <button
                  className="footer__top-btn"
                  onClick={() => {
                    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number, opts: object) => void } }).lenis
                    if (lenis) {
                      lenis.scrollTo(0, { duration: 1.0, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                  }}
                  id="back-to-top"
                >
                  ↑ Voltar ao topo
                </button>
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
