# copilot-instructions.md — Site Vitor Guia

Documentação de contexto para o GitHub Copilot ler em futuros prompts. Leia antes de editar
qualquer arquivo deste workspace.

## 1. Visão geral

Site pessoal/portfólio de **Vitor Aloisio do Nascimento Guia** — professor de TI (teste de
software), desenvolvedor de sistemas, especialista em segurança da informação, perito judicial
e investigador do Teste Público de Segurança da Urna Eletrônica do TSE (edições 2023 e 2025).
Residente em Carpina (PE).

- URL produção: https://www.vitor.guia.nom.br/
- Estilo visual (preferência do Vitor): **CLEAN, monocromático em cinza** (referência: sepbit.com),
  sem gradientes/efeitos pesados. Nada centralizado (textos, títulos, cards alinhados à esquerda).

## 2. Stack e estrutura de arquivos

- **Bootstrap 5.3.8** (CDN `cdn.jsdelivr.net`), **Bootstrap Icons 1.11.3**, fonte **Manrope**
  (Google Fonts, `display=swap`).
- `assets/css/styles.css` — único CSS local: override de variáveis de tema + navbar + ajustes.
- `assets/js/main.js` — scripts mínimos (ano no rodapé + sombra da navbar ao rolar).

Páginas:
| Arquivo | Página |
|---|---|
| `index.html` | Home (Sobre, Portfólio, Contato) |
| `404.html` | Página de erro 404 |
| `teste-urna/index.html` | Teste da Urna (edições 2025/2026) |
| `teste-urna-2023/index.html` | Teste da Urna 2023 |

## 3. Identidade visual (paleta e temas)

Tudo em tons de cinza (monocromático). Contraste ajustado para WCAG AA.

**Tema escuro** (`[data-bs-theme="dark"]` — navbar, hero, rodapé):
- bg `#5f666e` · texto `#f8f9fa` · secondary `#e6e8ea` · tertiary `#565e64`
- badge `.text-bg-primary` = texto `#212529` sobre `#f8f9fa` (override no CSS)

**Tema claro** (demais seções):
- bg `#f8f9fa` · texto `#646b72` · secondary `#676e76` · primary (acentos) `#495057` · tertiary `#eef0f3`
- `--bs-link-color: #495057`

**Botões**: hero usa `btn-light`/`btn-outline-light`; seções usam `btn-dark`/`btn-outline-dark`.
**Rodapé** é unificado nas 3 páginas (© + "Teste da Urna · Perícia Judicial · Segurança da Informação · Desenvolvimento de Sistemas"), sem links sociais.

## 4. Padrões de layout

- **Navbar** escura: marca "Vitor Guia" (`navbar-brand fw-bold`) sem ícone; links de âncora;
  na home **não** há "Início" nem botão "Fale comigo". Subpáginas: marca → `../index.html`.
- **Hero** escuro: kicker `text-uppercase text-primary` + `h1 display-4` + `lead text-secondary`
  + botões + `list-inline`. Home tem foto à direita; subpáginas são coluna única (`col-lg-9`).
- **Cabeçalho de seção**: kicker (uppercase) + `h2 fw-bold` + parágrafo subtítulo `text-secondary mb-4`.
- **Fundo das seções** alterna claro/terciário. **Cards sempre contrastam com o fundo**:
  - seção de fundo **terciário** → cards `bg-body` (claros);
  - seção de fundo **claro** → cards `bg-body-tertiary` (`#eef0f3`).
  - Todos os cards são `card h-100 border-0` (sem borda) e usam `col-md-6 col-lg-6` (grade 2×2).

## 5. Estruturas padronizadas de cards (por tipo de conteúdo)

- **YouTube**: `<div class="ratio ratio-16x9">` com `<iframe>` + `h3` + descrição.
- **Portal de notícia / citação (TSE/TRE-PE)**: card com `figure`/`blockquote.blockquote`
  (`border-start border-3 border-secondary-subtle` + ícone `bi-quote`) + `figcaption` "Fonte: <link>".
  ⚠️ **NÃO editar** o texto das citações nem o título do link de origem (é o título da página de destino).
- **Flickr**: card com `<ul>` de "data: link" (título sempre singular "Álbum de fotos no Flickr").
- **X/Twitter**: `blockquote.twitter-tweet` + `<script async src="https://platform.twitter.com/widgets.js">`
  no fim da página (renderiza como embed).
- **Certificado/foto**: `<div class="ratio ratio-16x9"><img class="object-fit-cover">`.

## 6. SEO / meta

- Cada página tem `lang="pt-BR"`, `<title>` enxuto com keywords, `meta description`.
- **Open Graph / Twitter Card** presentes nas 3 páginas:
  - `og:image` = `https://www.vitor.guia.nom.br/assets/img/og-image.jpg`
  - `og:type` = `profile` (home) / `website` (subpáginas); `og:url` por página; `twitter:card=summary_large_image`.
- **Favicon**: `link rel="icon"` → foto do hero `assets/img/vitor-bw-trans.png`
  (home: `assets/img/...`; subpáginas: `../assets/img/...`).

## 7. Ativos (assets/img/)

- `vitor-bw-trans.png` (foto do hero, 432×578)
- `certificado.webp` (teste-urna) · `certificado-2023.webp` · `jn-2023.webp` (teste-urna-2023)
- `og-image.jpg` (3543×2362, ~5,2 MB — pesado; ideal otimizar para ~1200px)

## 8. Conteúdo real (mapa de mídia)

### teste-urna (edição 2025/2026)
- Confirmação: YT `4oZwHc8vzi4` · Flickr `72177720333661725`/`72177720333625890` · TSE · TRE-PE
- Teste Público: Lembrança YT `kJd17vq2qC4` · Certificado img local · YT `AzdwoP9U4Yc` e `YZfJTjpef8c`
  · quote TRE-PE · Flickr `72177720330756169`/`72177720330670027`/`72177720330650482`
- Inspeção: YT `mNnK0WUFb8g` · X `YLopardi/status/1976019020097712171` · TSE · Flickr `72177720329578550`
- Edição 2023 → link `/teste-urna-2023`

### teste-urna-2023
- Teste Público 2023: Lembrança YT `qrWeMbo6QGY` (short) · Certificado img local · JN img local +
  GloboPlay `12148981` · Entrevista ao vivo YT `iFCh7nI7GLg` · quote TRE-PE · "Todo o evento"
  (Flickr + YT dos dias 27/28/29: `tkxH_9EBw5Y`, `k3HwSjRaiTE`, `n3LET3INzBU`, `wv_eF9tA3zc`, `iFCh7nI7GLg`)
- Inspeção 2023: YT `JEOlH1yoo0Y` · Flickr `72177720311858587` · quote TSE
- Edição 2025 → link `/teste-urna`

## 9. Gotchas importantes

- **Bootstrap 5.3 NÃO tem utilidades scroll-margin** — `scroll-mt-5` no HTML é no-op. O CSS local já
  tem `[id]{ scroll-margin-top: 76px }` para as âncoras não ficarem sob a navbar sticky. Não remover.
- **`object-fit-cover`** é nativo do Bootstrap 5.3 (para fotos em cards 16:9).
- Os textos das **citações** (blockquote) e os **títulos dos links de origem** não devem ser editados
  (decisão do usuário).
- Ao validar no navegador local, usar `python3 -m http.server`; lembrar de **hard refresh** (o
  navegador cacheia CSS/HTML) — pode-se forçar com `?v=N` na URL.
