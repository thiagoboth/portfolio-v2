# Portfolio v2 — TODO

> Organizado por seção. Legenda: 🔴 Crítico · 🟠 Alto · 🟡 Médio · 🟢 Baixo

---

## Hero

- [ ] 🟠 Substituir `href="https://github.com"` pelo link real do perfil (`Hero.tsx:436`)
- [ ] 🟡 Adicionar `aria-label` nos botões CTA (`Hero.tsx:402–415`)
- [ ] 🟢 Esconder o scroll indicator no mobile — sem media query específica (`Hero.tsx:454–464`)
- [ ] 🟢 Usar `lenis.scrollTo` nos botões CTA em vez de `scrollIntoView` nativo

---

## Sobre

- [ ] 🟠 Adicionar foto de perfil real — avatar usa só iniciais "TB" (`Sobre.tsx:78–81`)
- [ ] 🟡 Externalizar bio, anos de experiência e skills para um arquivo de config/dados
- [ ] 🟢 Adicionar media queries para telas muito pequenas (≤480px) (`Sobre.css:232–289`)

---

## Serviços

- [ ] 🟡 Adicionar `onClick` ou `href` nos cards de serviço — atualmente sem interação (`Servicos.tsx:135–147`)
- [ ] 🟡 Fallback de hover/spotlight para dispositivos touch (`Servicos.css:41–56`)
- [ ] 🟢 Adicionar `aria-label` nos ícones Lucide dos cards (`Servicos.tsx:173–175`)

---

## Projetos

- [ ] 🔴 Adicionar `onClick` / links reais nos botões "Ver Demo" e "Código" (`Projetos.tsx:240–247`)
- [ ] 🔴 Substituir dados mock por projetos reais (nome, descrição, URLs) (`Projetos.tsx:9–54`)
- [ ] 🟠 Adicionar screenshots/mockups reais no browser mockup — exibe só placeholders visuais
- [ ] 🟡 Adicionar campos `demoUrl` e `repoUrl` no objeto de projeto
- [ ] 🟢 Melhorar navegação por teclado (setas ←/→) na lista de projetos

---

## Contato

- [ ] 🔴 Integrar formulário com serviço real de e-mail (ex: Resend, EmailJS, SendGrid) — `handleSubmit` é mock (`Contato.tsx:29–35`)
- [ ] 🟠 Adicionar validação client-side no formulário (formato de e-mail, tamanho de mensagem) (`Contato.tsx:220–231`)
- [ ] 🟠 Verificar/atualizar número de WhatsApp (`Contato.tsx:48–50`)
- [ ] 🟡 Resetar os campos do formulário após envio
- [ ] 🟡 Tornar badge "Disponível para novos projetos" configurável (não hardcoded)
- [ ] 🟢 Adicionar proteção anti-spam (honeypot ou rate limit simples)
- [ ] 🟢 Melhorar `aria-label` nos inputs do formulário

---

## Infraestrutura / Shared

### Navbar
- [ ] 🟡 Adicionar handler `ESC` para fechar o menu mobile (`Navbar.tsx:106–116`)
- [ ] 🟢 Adicionar `aria-pressed` no toggle de tema (`Navbar.tsx:80–92`)

### Loader
- [ ] 🟡 Sincronizar duração do loader entre `Loader.tsx` e `App.tsx` — atualmente 2200ms vs 2800ms hardcoded
- [ ] 🟢 Adicionar região `aria-live` no loader para screen readers

### ParticlesBg
- [ ] 🟠 Adaptar cor das partículas ao tema light/dark — atualmente roxo fixo (`ParticlesBg.tsx:66`)
- [ ] 🟠 Reduzir partículas no mobile / adicionar limite de frame rate
- [ ] 🟢 Corrigir `devicePixelRatio` no canvas para displays de alta densidade (`ParticlesBg.tsx:26–28`)

### ScrollTypewriter
- [ ] 🟢 Adicionar `aria-live="polite"` para anunciar texto dinâmico a screen readers

### useScrollMachine
- [ ] 🟡 Tornar `TRANSITION_ZONE_PX` responsivo ao `window.innerHeight` em vez de fixo em 300px (`useScrollMachine.ts:6`)
- [ ] 🟢 Diferenciar snap threshold para touch vs mouse

### globals.css
- [ ] 🟠 Esconder cursor customizado em touch devices — `@media (hover: none)` (`globals.css:162–184`)
- [ ] 🟡 Adicionar breakpoints faltantes: ≤480px, 768–1024px, ≥1440px (`globals.css:251–256`)
- [ ] 🟡 Adicionar `<link rel="preload">` e fonte fallback para o Google Fonts

---

## Deploy / Configuração

- [ ] 🔴 Criar sistema de configuração (`.env` ou arquivo de config) para URLs sociais, endpoint do formulário e dados pessoais
- [ ] 🟠 Configurar domínio e deploy (Coolify ou outro)
- [ ] 🟡 Adicionar meta tags de SEO (og:image, description, title por seção)
- [ ] 🟡 Adicionar favicon real
- [ ] 🟢 Configurar analytics (Plausible, Umami ou Google Analytics)
- [ ] 🟢 Adicionar sitemap.xml e robots.txt
