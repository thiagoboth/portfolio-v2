# Relatório de SEO: thiagobotelhodev.com.br

Data: 17/12/2026. Comparação entre a **produção** (site no ar) e a branch **`feat/seo-performance`** (alterações locais ainda sem commit).

## Resumo

| Item | Produção | Branch |
|---|---|---|
| Lighthouse SEO (mobile) | 100 | (não medido, mas o HTML só melhora) |
| Lighthouse Acessibilidade | 94 | igual (mesmos problemas de CSS) |
| HTML que o Google recebe | `<div id="root"></div>` **vazio**, todo o conteúdo depende de JS | **Pré-renderizado** (33 KB de HTML com H1, H2, textos e links) |
| JS principal | 337 KB (106 KB gzip) | 224 KB (69 KB gzip) |
| Fontes | 4 famílias, bloqueiam a renderização | 2 famílias, carregamento sem bloqueio |

O Lighthouse dá 100 porque só confere o básico (title, description, canonical, robots). Os problemas reais estão abaixo do que ele mede.

**A branch resolve o maior problema da produção (conteúdo vazio sem JS). Publique ela assim que possível.** O resto está ordenado por impacto.

---

## 🔴 Prioridade alta

### 1. Publicar o prerender (branch)
Em produção o HTML não tem nenhum texto visível, só `<noscript>`. O Google renderiza JS, mas com atraso, e muitos crawlers (Bing, LinkedIn, WhatsApp, crawlers de IA como GPTBot, ClaudeBot e PerplexityBot) **não executam JS**. Para eles o site está vazio. A branch corrige isso com `scripts/prerender.mjs` + `hydrateRoot`. O build local passou e gera HTML completo.

### 2. Soft 404: qualquer URL retorna 200 com a home
`https://thiagobotelhodev.com.br/pagina-inexistente-xyz` retorna **200** com o conteúdo da home. Causa: `try_files $uri $uri/ /index.html;` no Nginx do `Dockerfile`. O Google trata isso como "soft 404" e pode indexar URLs lixo como duplicatas da home.
**Correção:** como é uma página única sem rotas, troque por:
```nginx
location = / { try_files /index.html =404; }
location / { try_files $uri $uri/ =404; }
error_page 404 /404.html;
```
Depois crie um `public/404.html` simples, com link para a home.

### 3. Domínio `www` quebrado
- `https://www.thiagobotelhodev.com.br` → **erro de certificado SSL**
- `http://www.thiagobotelhodev.com.br` → **404**

Quem digita "www" encontra um site quebrado, e links externos com www perdem autoridade. **Correção:** adicione `www.thiagobotelhodev.com.br` no Coolify (ou no proxy) com SSL e redirecione com **301** para a versão sem www.

### 4. Redirecionamento HTTP → HTTPS é 307 (temporário)
`http://thiagobotelhodev.com.br/` → **307**. Deveria ser **301/308** (permanente) para consolidar autoridade. Ajuste no proxy (Traefik/Caddy do Coolify) para redirecionamento permanente.

### 5. Projetos (SER TEC e GÁB.E) com problemas de indexação
Os projetos estão no mesmo domínio e contam como parte do seu site para o Google:
- **SER TEC** (`/sertecmetalworks/`): o `robots.txt` dele aponta o sitemap para `https://sertecmetalworks.com.br/...`, um **domínio que não existe** (não resolve no DNS). Não há `<link rel="canonical">` nem `og:url`. Há até um comentário TODO visível no robots.
- **GÁB.E** (`/gabriella-portfolio/`): o HTML também é **vazio** (SPA sem prerender), sem canonical. `/gabriella-portfolio/robots.txt` e `/gabriella-portfolio/sitemap.xml` retornam a página HTML (soft 404).
- Ambos respondem com e sem barra final (`/sertecmetalworks` e `/sertecmetalworks/`): conteúdo duplicado. Escolha uma versão e redirecione a outra com 301.
- O sitemap principal (`/sitemap.xml`) **não lista** essas páginas.

**Decisão necessária (pergunta abaixo):** se esses projetos vão para domínio próprio, coloque `noindex` ou canonical para o domínio final. Se vão continuar no seu domínio, corrija canonical e sitemap e adicione as URLs ao seu `sitemap.xml`. Hoje eles são as páginas com mais conteúdo do domínio (a SER TEC tem 200 KB de HTML rico) e podem ajudar seu SEO como prova de trabalho.

---

## 🟠 Prioridade média: conteúdo e palavras-chave

### 6. Página única = poucas palavras-chave ranqueáveis
Uma one-page só ranqueia bem para 1 ou 2 termos. Hoje tudo disputa a mesma URL. Recomendo páginas dedicadas (podem ser estáticas, geradas no build):
- `/criacao-de-site-institucional`
- `/landing-page`
- `/site-para-arquitetos-e-designers` (nicho que você já atende com o GÁB.E)
- `/cases/ser-tec-metal-works` e `/cases/studio-gabe`: estudo de caso com problema → solução → resultado, prints e números.

Cada uma com title, description, H1 próprio e schema `Service` ou `CreativeWork`.

### 7. Falta SEO local
Seu público procura "criação de sites **em [cidade]**". Nada no site menciona cidade ou região (DDD 17 sugere a região de São José do Rio Preto / Olímpia). Sugestões:
- Incluir a cidade/região no title, na description, no H1 ou subtítulo e no rodapé ("Atendimento em [cidade] e online em todo o Brasil").
- Adicionar `address` (`addressLocality`, `addressRegion`, `addressCountry`) e `areaServed` com cidades no JSON-LD.
- **Criar o Perfil da Empresa no Google (Google Business Profile).** É o item de maior retorno para buscas locais, e o link dele deve entrar no `sameAs`.

### 8. Palavras-chave sugeridas (validar volume no Google Keyword Planner ou Search Console)
- Principais: *criação de sites*, *criação de site profissional*, *desenvolvedor de sites freelancer*, *fazer site para empresa*, *site institucional*.
- Cauda longa: *quanto custa um site profissional*, *site para arquiteto*, *site para designer de interiores*, *landing page para WhatsApp*, *site para indústria*, *criação de sites [cidade]*.
- Hoje os textos usam muito "sob medida" e "alta conversão" (termos de quem vende) e pouco "criar site", "fazer site", "site para empresa" (termos de quem busca). Misture os dois.

### 9. Adicionar FAQ
Uma seção de perguntas frequentes com schema `FAQPage`: "Quanto custa um site?", "Quanto tempo leva?", "Preciso pagar hospedagem?", "O site aparece no Google?", "Vocês fazem manutenção?". Isso captura buscas em formato de pergunta, alimenta respostas de IA (AEO) e responde objeções de venda.

### 10. Prova social e E-E-A-T
- **Sem foto real:** o "TB" no lugar do avatar reduz a confiança. Adicione uma foto profissional (com `alt`) e `image` no schema `Person`.
- **Sem depoimentos:** adicione depoimentos dos clientes (Evandro/SER TEC, Gabriella) com nome e empresa.
- **Sem imagens nos projetos:** os cards são "previews" desenhados em CSS. Use screenshots reais (`.webp`, com `alt` descritivo e `width`/`height`). Isso também habilita o Google Imagens.
- "8+ anos" aparece sem contexto: cite empresas e tecnologias, ou ponha um link para o LinkedIn na seção "Quem vai cuidar do seu projeto".

---

## 🟡 Prioridade baixa: ajustes técnicos

11. **`<noscript>` duplicado (branch):** com o prerender, o bloco `<noscript>` do `index.html` virou redundante e cria um **segundo `<h1>`** e H2s repetidos. Remova.
12. **Hierarquia de headings:** no rodapé, `h4` vem logo depois de `h2`/`h3` (falha do Lighthouse `heading-order`). Troque os títulos do rodapé por `<p>`/`<span>` estilizados ou use `h3`. O eyebrow "01 // Projetos em produção" também é só texto e está correto. Mantenha assim.
13. **Contraste (Acessibilidade 94):** o botão azul `#3b82f6` com texto branco tem contraste 3.67 (mínimo 4.5). Use `#2563eb` ou mais escuro. Os labels `#64748b` sobre fundo escuro também falham: use `#94a3b8`. Acessibilidade é sinal indireto de qualidade.
14. **`meta keywords`:** o Google ignora. Pode remover (não prejudica, só é ruído).
15. **JSON-LD:**
    - `Person.email` usa `mailto:`, mas `ProfessionalService.email` não. Padronize sem `mailto:`.
    - Adicione `image` (sua foto), `address`, `priceRange` (ex.: `"$$"`) e `logo` no `ProfessionalService`.
    - Ligue o `WebSite` ao autor: `"publisher": {"@id": ".../#person"}`.
    - Adicione `WebPage` com `about`/`mainEntity` e os projetos como `CreativeWork` com `url` e `author`.
    - Valide em https://validator.schema.org e no Teste de Resultados Avançados do Google.
16. **`site.webmanifest`** é servido como `application/octet-stream`. Adicione `types { application/manifest+json webmanifest; }` no Nginx. Inclua também ícones PNG 192/512 e um `apple-touch-icon` (180×180), porque só o SVG não cobre iOS nem alguns navegadores.
17. **Favicon:** adicione `favicon.ico`/PNG 48×48. O Google exige favicon de pelo menos 48px para mostrar na SERP, e alguns crawlers pedem `/favicon.ico` direto.
18. **Cache do HTML:** em produção o `index.html` não manda `Cache-Control`. A branch adiciona `no-cache`, o que está correto.
19. **Headers de segurança:** faltam `Strict-Transport-Security` (HSTS) e `Content-Security-Policy`. Não são fator de ranking direto, mas HSTS é recomendado e dá credibilidade em auditorias.
20. **`sitemap.xml`:** `<changefreq>` e `<priority>` são ignorados pelo Google. O importante é o `<lastmod>` correto. Inclua as novas páginas e os cases.
21. **`llms.txt`:** está bom. Mantenha atualizado com as novas páginas de serviço e o FAQ.
22. **Links internos:** a navegação usa só âncoras (`#projetos`). Quando existirem páginas de serviço e cases, ligue-as a partir da home com texto descritivo ("criação de site institucional", e não "saiba mais").
23. **`target="_blank"` nos projetos:** abrir os próprios projetos em nova aba está OK. Como são do mesmo domínio, considere abrir na mesma aba para manter o fluxo e as métricas de navegação.

---

## Fora do código (fazer manualmente)

- **Google Search Console:** verificar o domínio (via DNS), enviar o `sitemap.xml`, acompanhar "Páginas" (soft 404) e "Desempenho" (palavras-chave reais).
- **Bing Webmaster Tools:** importar do Search Console (2 minutos).
- **Google Business Profile** (item 7).
- **Backlinks:** link do site no LinkedIn, GitHub, Instagram e Behance; rodapé "Desenvolvido por Thiago Botelho" nos sites dos clientes (SER TEC, GÁB.E) apontando para você; diretórios como Workana, 99Freelas e GetNinjas.
- **Analytics:** não há nenhuma ferramenta de métricas. Sugestão: Google Analytics 4 ou uma alternativa leve e sem cookies (Plausible/Umami, que você pode hospedar no Coolify), com evento de clique no WhatsApp para medir conversão.

---

## Perguntas para você

1. **Qual cidade/região você quer priorizar** no SEO local? (O DDD 17 sugere Rio Preto/Olímpia.) Ou o foco é só "Brasil, online"?
2. **SER TEC e GÁB.E vão ganhar domínio próprio** (ex.: `sertecmetalworks.com.br`)? Isso define se elas entram no seu sitemap ou recebem canonical externo.
3. Topa criar **páginas separadas por serviço e por case** (item 6)? Exige sair da one-page pura, mas é o que mais aumenta as palavras-chave ranqueáveis.
4. Tem **foto profissional** e **depoimentos** dos clientes para usar?
5. Quer mostrar **faixa de preço** ("a partir de R$ X")? Ajuda tanto no SEO ("quanto custa um site") quanto a filtrar leads.
