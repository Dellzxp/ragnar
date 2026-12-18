# RAGNAR — Força sem ruído

Site institucional fictício de uma academia de musculação, funcional, HIIT e cardio.
Página única, estática, sem dependências externas de runtime: HTML, CSS e JavaScript puros,
fonte variável **Archivo** self-hosted e imagens locais.

> **Projeto fictício e demonstrativo.** Marca, endereço, telefone, e-mail, equipe, relatos e
> valores são inventados. O formulário **não envia nem armazena dados** — apenas valida,
> simula o envio e mostra um resumo na tela. Os avisos de demonstração aparecem em `.fineprint`
> na página.

## Conceito — "FORÇA SEM RUÍDO"

Direção industrial escura/papel/vermelho levada ao essencial: preto (#070707) e off-white
(#f5f4f0) em 60/30, vermelho (#e10600) reservado para sinal e ação em 10, contraste alto e
hierarquia limpa.

- **Tipografia:** Archivo variável (`wght 100–900`, `wdth 62–125`) self-hosted em
  `assets/fonts/` (latin + latin-ext). Display em peso 800 com `font-stretch` 104–114% e caixa
  alta; corpo em 400/500 na largura normal; textos corridos com pelo menos 1rem; tamanhos
  menores ficam restritos a rótulos e notas legais.
- **Hierarquia:** cada seção tem um único `h2` e uma linha de apoio (`.lead`); a página não
  tem "Índice", trilho lateral, numeração de módulos, "Unidade 01", "Ficha técnica",
  "Zona 01/05", kickers, grão ou filetes decorativos. As âncoras de seção foram preservadas.
- **Conversão única:** todos os CTAs de plano, modalidade e navegação levam à matrícula
  (`#solicitacao`).

## Estrutura de arquivos

```
ragnar/
├── index.html            # marcação semântica completa + JSON-LD
├── css/
│   ├── styles.css        # tokens, componentes, breakpoints e reduzir movimento
│   └── fonts.css         # @font-face self-hosted (Archivo variável, latin + latin-ext)
├── js/
│   └── main.js           # interações sem dependências
├── assets/
│   ├── fonts/            # archivo-var-latin.woff2 · archivo-var-latin-ext.woff2
│   └── images/           # 14 imagens (hero, sobre, modalidades, ambientes, equipe, og)
├── favicon.svg · apple-touch-icon.png
├── robots.txt · sitemap.xml
└── README.md
```

## Seções e âncoras

Barra superior fixa de 64 px (marca à esquerda; CTA e navegação inline em desktop; abaixo de
60rem, CTA + botão "Menu"). Os links do topo são Modalidades, Ambientes, Planos, Equipe,
Dúvidas e Contato.

| Seção | Âncora | Conteúdo |
| --- | --- | --- |
| Início | `#inicio` | Herói dividido foto/conteúdo, título com segunda linha vazada, uma linha de horário e CTAs |
| Aviso / Manifesto | `#aviso` | Dois blocos de texto + `sobre.jpg` e três princípios sem numeração |
| Modalidades | `#protocolos` | 4 modalidades em abas verticais acessíveis (nome + tags) + painel com foto, descrição e dados; CTA `data-modalidade` |
| Ambientes | `#planta` | Planta SVG sem marcadores numerados + botões-legenda + painel com foto e descrição; ambiente 1 ativo já no carregamento |
| Planos | `#niveis` | Matriz em desktop (coluna PRO invertida) e cartões empilhados abaixo de 56rem; CTA `data-plan` |
| Matrícula | `#solicitacao` | Introdução em duas colunas + folha branca com formulário, estado de carregamento, sucesso e reset |
| Equipe e relatos | `#registro` · `#depoimentos` | Equipe (3 fichas sem numeração) e 3 depoimentos fictícios com borda superior vermelha e meta "Aluna/Aluno fictícia/o" |
| Dúvidas | `#manual` | `h2` em coluna lateral fixa + acordeão com 8 perguntas frequentes |
| Contato | `#base` | Placa escura (Endereço, Horários, Contato) + croqui em SVG |
| Rodapé | — | Navegação, avisos legais e ano dinâmico |
| Conteúdo | `#conteudo` | Alvo do skip link (foco programático) |

## Funcionalidades e comportamentos

- **Barra superior e menu:** em `≥ 60rem` a navegação fica inline. Abaixo disso, o botão
  "Abrir menu" (`aria-expanded`, `aria-label` alternando para "Fechar menu") abre um painel em
  tela cheia com trava de rolagem do body, foco inicial no primeiro link, foco preso entre
  marca, botão, links e CTA (Tab/Shift+Tab), fechamento por Esc com retorno do foco ao botão,
  fechamento ao clicar em um link e fechamento automático ao cruzar para o breakpoint de
  desktop. Em `≤ 22rem` o botão vira ícone e mantém o `aria-label`.
- **Modalidades:** abas com `role="tab"`, `aria-selected`, `tabindex` itinerante e
  `aria-orientation` sincronizado (vertical em desktop, faixa horizontal rolável abaixo de
  56rem); setas, Home e End funcionam nos dois eixos.
- **Ambientes:** clique ou teclado (setas/Home/End) sincroniza botão (`aria-pressed`), painel
  (`hidden`), forma no SVG (`.is-active`) e foto correspondente. A zona inicial é sincronizada
  no carregamento (botão, painel, SVG e foto ativos desde o início).
- **Planos e Modalidades → Matrícula:** CTAs de plano pré-selecionam o plano, exibem o aviso de
  plano escolhido e levam o foco ao campo Nome; CTAs de modalidade pré-selecionam a modalidade,
  destacam o campo por 1,8 s e o focam. Funcionam também a partir do estado de sucesso.
- **Formulário demonstrativo:** valida nome, e-mail, telefone (máscara com DDD, remove código
  +55) e plano; erros por campo com `aria-invalid` e `aria-describedby`, resumo de status,
  foco no primeiro campo inválido; envio simulado com botão desabilitado, `aria-busy` e
  spinner; sucesso com resumo em 5 linhas e foco no título; reset limpa campos, erros e resumo
  e devolve o foco ao início da seção.
- **Dúvidas:** acordeão com apenas um item aberto por vez, setas/Home/End entre perguntas.
- **Movimento:** revelações pontuais via `IntersectionObserver`; com
  `prefers-reduced-motion: reduce`, rolagem e animações são neutralizadas.
- **Acessibilidade:** skip link, um único `h1`, landmarks, `aria-controls`/`aria-expanded`
  coerentes, foco visível, alvos clicáveis ≥ 24 px (CTA e botão de menu do topo com ≥ 44 px),
  contraste AA. `window.__ragnarReady` é definido como `true` ao final da inicialização.

## Responsividade

- `≥ 60rem` (960 px+): navegação inline, matriz de planos, abas verticais, planta em duas
  colunas e formulário ao lado da introdução.
- `< 60rem`: navegação recolhe para o botão "Menu".
- `≤ 56rem` (896 px): matriz de planos vira cartões empilhados, abas viram faixa horizontal,
  planta e blocos se empilham.
- `≤ 48rem`, `≤ 40rem`, `≤ 36rem`, `≤ 30rem`, `≤ 22rem`: ajustes sucessivos de equipe,
  princípios, formulário, CTA do topo, rodapé em uma coluna e botão de menu em ícone.
- `pointer: coarse` amplia alvos de toque; `prefers-reduced-motion: reduce` neutraliza
  transições e rolagem suave.

## SEO e metadados

Título e descrição únicos, canonical, Open Graph e Twitter Card, `og-image.jpg`,
`theme-color`, favicon e apple-touch-icon, `robots.txt`, `sitemap.xml` e JSON-LD
(`ExerciseGym` + `FAQPage` com endereço, horários, contato e perguntas fictícias). Todas as
14 imagens têm texto alternativo descritivo e atributos `width`/`height` iguais às dimensões
reais dos arquivos.

## Publicação

- **GitHub:** https://github.com/Dellzxp/ragnar
- **GitHub Pages:** https://dellzxp.github.io/ragnar/ (canonical, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml` apontam para essa URL)

## Como executar localmente

Qualquer servidor estático na pasta `ragnar/`:

```bash
cd ragnar
python -m http.server 4180
# abra http://127.0.0.1:4180/
```

Também funciona abrindo `index.html` diretamente, pois os caminhos são relativos.

## Registro de verificação (QA real)

- **DOM estático (desktop, Chrome via OpenCode):** 84 IDs sem duplicatas, nenhuma referência
  ARIA ou `label[for]` órfã, todas as âncoras resolvendo, 14 imagens com `alt` e
  `width`/`height` conferindo com as dimensões reais, `h1` único, 8 `h2`, 37 `h3`, sem termos
  obsoletos ("Índice", "Unidade", "Ficha técnica" etc.), sem números no SVG da planta,
  JSON-LD `ExerciseGym` + `FAQPage`. Fontes Archivo 400/600/800 carregadas
  (`document.fonts.check`), `font-stretch` 108% no `h1`, peso 800.
- **Comportamentos:** abas de modalidades por clique e teclado (setas, Home, End, eixos);
  ambientes por clique e teclado com estado inicial sincronizado; CTA de plano (`PRO`) →
  select, aviso, foco em `nome` e topo da seção em 72 px; CTA de modalidade (`HIIT`) →
  select, destaque temporário e foco; formulário vazio, parcial, máscara
  `(11) 98765-4321`, carregamento com spinner e `aria-busy`, sucesso com resumo de 5 linhas
  e foco no título, reset completo e CTA a partir do sucesso; FAQ com item único e teclado
  (setas, Home, End, wrap); âncoras do topo pousando a 72 px e marca voltando ao topo (y=0);
  28/28 revelações visíveis ao rolar.
- **Menu móvel (390×932, iframe same-origin):** estado inicial fechado, abertura com foco no
  primeiro link, painel cobrindo a tela abaixo do topo, trava de rolagem, focus trap nos dois
  sentidos, Esc fechando e devolvendo foco, clique em link fechando, fechamento automático ao
  cruzar para 1000 px; em 320×568 o painel rola até o CTA e o trap continua funcionando.
- **Responsivo em 13 larguras (320, 360, 390, 430, 480, 600, 768, 900, 959, 960, 1024, 1120,
  1440 px):** overflow horizontal 0, elementos fora da viewport 0, alvos interativos abaixo
  de 24 px = 0 (menor altura 36 px), alternância correta de topnav/menu e matriz/cartões. Os
  únicos textos abaixo de 14 px são rótulos intencionais (`.plan-card__limits-title` 12 px e
  `.member__role` 13 px).
- **Recursos:** 18 recursos locais, nenhuma requisição externa, apenas
  `archivo-var-latin.woff2` baixado na página padrão.
- **Lighthouse (reexecutado após os últimos ajustes):** Acessibilidade **1.0**, Boas Práticas
  **1.0**, SEO **1.0**, `failures: []`.
- **Console:** sem erros em recarregamento limpo.
- **Revisão visual:** capturas em desktop de todas as seções (herói, aviso, modalidades,
  ambientes, planos, matrícula, registro, relatos, dúvidas, contato, rodapé) e em 390×932 e
  320×700 (incluindo menu aberto).

### Limitações honestas

- A ferramenta de Lighthouse disponível não expõe métricas de desempenho (Performance); não
  há benchmark de Core Web Vitals neste registro.
- `prefers-reduced-motion` não pôde ser emulado no navegador disponível; a regra CSS/JS foi
  inspecionada, mas não testada em execução com a preferência ativa.
- Playwright MCP/npm não estava disponível no ambiente; os testes de largura móvel foram
  executados em iframe same-origin no navegador do app, e não em dispositivos reais.
- Imagens `loading="lazy"` dentro de abas e zonas ocultas carregam sob demanda ao abrir o
  painel correspondente (verificado que todas carregam ao serem exibidas e que as dimensões
  reais conferem com os atributos).
- Sem backend: nenhum dado do formulário sai do navegador.
- O motor do Impeccable (`font-fetch`/`detect`) não pôde ser baixado neste ambiente; a fonte
  Archivo foi obtida manualmente do Google Fonts e o detector automático do Impeccable não
  foi executado.
