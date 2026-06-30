# TPC Performance — Landing Page

Documentação completa do repositório `scrylk/tpc`. Quando precisar entender o
que é, como roda, ou onde mexer, começa aqui.

---

## 1. O que é

Landing page institucional da **TPC Performance** (razão social *Thomas
PowerChip*), oficina de reprogramação de injeção eletrônica (remap/chiptuning)
de Panambi/RS. O objetivo da página é gerar lead: apresentar o serviço, mostrar
ganhos reais de potência/torque, e empurrar o visitante pro WhatsApp ou pro
formulário de contato.

É o **topo do funil**. Quem fecha vira cliente e, no futuro, entra no
**TPC Painel** (`scrylk/tpc-painel`), o app de carteira pré-paga de pontos. Os
dois repos se completam: a landing capta, o painel converte e opera. A
integração entre eles está descrita na seção 9.

Negócio:
- **Razão social**: Thomas PowerChip
- **Endereço**: R. Hermann Meyer, 34, Centro, Panambi/RS, CEP 98280-000
- **Telefone/WhatsApp**: (55) 99957-2035
- **Email**: contato@tpcperformance.com.br
- **Redes**: @thomaspowerchip (Instagram, TikTok, YouTube, Facebook)
- Dados centralizados em `lib/business.ts` — fonte única, não espalhar pelo código.

---

## 2. Início do projeto e tempo trabalhado

- **Primeiro commit**: 2026-05-12.
- **Histórico**: o repositório tem o histórico achatado em um único commit
  (`first commit`), então a timeline granular não é recuperável pelo git. O que
  existe hoje é o estado consolidado da landing.
- **Antecede o painel**: a landing nasceu antes do TPC Painel (cujo primeiro
  commit é de 2026-05-19), como a primeira peça pública da marca.
- **Volume**: ~4.4 mil linhas de TypeScript/TSX, 37 arquivos versionados.

---

## 3. Stack e tecnologias

| Camada | Tecnologia | Versão |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.6 |
| UI | React + React DOM | 19.2.6 |
| Linguagem | TypeScript (strict) | 5.6.3 |
| Estilo | Tailwind CSS | 3.4.15 |
| 3D | React Three Fiber | 9.6.1 |
| 3D utils | @react-three/drei | 10.7.7 |
| Engine 3D | three.js | 0.170.0 |
| Fontes | Geist + Geist Mono (via Google Fonts CDN) | — |
| Lint | ESLint + eslint-config-next | 9 / 16.2.6 |
| Build CSS | PostCSS + autoprefixer | 8.4.49 / 10.4.20 |

Observações:
- **Sem framework de animação** (Framer Motion não é usado). Animação é CSS
  keyframes + JS dirigido por `requestAnimationFrame` (`useScrollProgress`,
  `useCounter`).
- **Sem i18n**: PT-BR hardcoded (`lang="pt-BR"`).
- **Sem CMS** e **sem banco de dados**: leads ficam num arquivo JSON local
  (`.data/contacts.json`).
- **Sem analytics** configurado (sem GA, sem Sentry) até aqui.

---

## 4. Estrutura de pastas

```
tpc/
├── app/
│   ├── globals.css              Design system + keyframes globais
│   ├── layout.tsx               Root layout, metadata, ContactModalProvider
│   ├── page.tsx                 Composição da landing (ordem das seções)
│   ├── icon.png                 Favicon
│   ├── api/contact/route.ts     POST /api/contact (recebe lead, valida, salva)
│   └── admin/contatos/          Painel interno de leads (Basic Auth)
│       ├── page.tsx             Lista (force-dynamic)
│       ├── actions.ts           Server actions (aceitar/recusar/responder)
│       └── ContactsList.tsx     Tabela interativa
├── components/
│   ├── landing/                 13 seções da página (ver seção 6)
│   ├── ui/Logo.tsx              Logo da TPC (next/image)
│   ├── contact/ContactModal.tsx Modal de formulário de contato
│   └── chat/ChatWidget.tsx      Assistente de FAQ (árvore de intents, não-IA)
├── lib/
│   ├── business.ts              Dados do negócio (endereço, telefones, redes)
│   ├── contact-modal.tsx        Context provider do modal
│   ├── contacts-store.ts        Store de leads em JSON (.data/contacts.json)
│   ├── email-template.ts        Builder de email HTML de resposta
│   └── hooks/
│       ├── useScrollProgress.ts Progresso de scroll 0-1 (gira o carro 3D)
│       ├── useReveal.ts         IntersectionObserver (fade-in ao rolar)
│       └── useCounter.ts        Contador animado (ease-out cúbico)
├── public/
│   ├── _LOGO_TCP.png            Logo (aspect 780:343)
│   └── models/sportscar.fbx     Modelo 3D do carro (adicionado manualmente)
├── middleware.ts                Basic Auth pra /admin/*
├── tailwind.config.ts           Tokens de cor, tipografia, animações
├── next.config.mjs              strictMode + optimizePackageImports drei
└── tsconfig.json                ES2022, strict, alias @/*
```

---

## 5. Rotas

| Método | Rota | O que faz | Auth |
|---|---|---|---|
| GET | `/` | Landing page completa | pública |
| POST | `/api/contact` | Recebe lead do formulário, valida nome/email, salva em JSON | pública |
| GET | `/admin/contatos` | Lista de leads pro time TPC triar | Basic Auth |

- A landing é página única (single page) composta no `app/page.tsx`.
- `/admin/contatos` é protegida por **HTTP Basic Auth** via `middleware.ts`,
  conferindo a env `ADMIN_PASSWORD`. Não tem Clerk nem OAuth aqui. Se
  `ADMIN_PASSWORD` não estiver setada, o middleware libera (cuidado em prod).

---

## 6. Seções da landing (`components/landing/`)

Ordem de render no `page.tsx`:

1. **Preloader** — barra de loading 00% → 100% (2s), some com fade.
2. **Nav** — nav fixo no topo, blur de fundo, botão "Agendar" abre o modal.
3. **Hero** — headline com reveal animado, `HeroCar` SVG de fundo, 2 CTAs
   (WhatsApp + âncora pra ganhos).
4. **Study** — seção 3D: cards flutuantes + `CarScene` (R3F Canvas). No mobile
   cai pro `HeroCar` SVG pra evitar custo de WebGL.
5. **Numbers** — 3 stats com contador animado (+30% torque, +25% potência,
   −15% consumo).
6. **Device** — mockup de scanner OBD-II com drag-to-rotate e carrossel de telas.
7. **Process** — 4 passos do processo (scan → ler ECU → mapa novo → flash/teste).
8. **Testimonial** — depoimento + stats antes/depois (ex: Lamborghini Huracán).
9. **Footer** — info da empresa, redes, endereço com mapa embed.
10. **CtaBar** — pílula fixa no rodapé com oferta, dispensável.
11. **ScrollDot** — marcador vermelho de progresso de scroll (desktop).
12. **ChatWidget** — assistente de FAQ com árvore de intents (50+ nós),
    integra com WhatsApp, Maps e o formulário. Não usa IA.

`HeroCar.tsx` e `CarScene.tsx` são primitivas visuais (SVG do carro e cena 3D)
usadas pelas seções acima.

### Cena 3D (`CarScene.tsx`)
- Carrega `public/models/sportscar.fbx` via `useFBX` do drei (lazy + fallback).
- Material de pintura na cor `#e1261c` (vermelho TPC), metalness 0.85, clearcoat.
- Environment HDRI preset `studio`, 3 luzes (direcional, fill, ponto vermelho).
- Câmera perspectiva FOV 28, rotação dirigida por `useScrollProgress`.

---

## 7. Design system

Tokens em `tailwind.config.ts` (extraídos da logo):

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#000000` | Fundo principal |
| `bg-surface` | `#0a0a0a` | Cards |
| `bg-elevated` | `#141414` | Superfícies elevadas |
| `ink` | `#ebebeb` | Texto primário |
| `ink-muted` | `#888888` | Texto secundário |
| `ink-subtle` | `#555555` | Texto terciário |
| `red` | `#e1261c` | Acento primário (brand) |
| `red-dark` | `#a41b14` | Acento secundário |
| `line` | `rgba(255,255,255,0.08)` | Bordas sutis |

- Tema **dark** em tudo. Mobile-first, expande pra desktop com `md:`/`lg:`.
- Tipografia `display-xl/lg/md` com `clamp()` responsivo.
- Keyframes próprios: `bar-fill`, `blink`, `fade-in`, `rise`, `scroll-nudge`,
  `cta-in`, `spin-slow`. Sem plugins de Tailwind.

---

## 8. Fluxo de leads e admin

1. Visitante abre o `ContactModal` (nome, email, telefone, veículo, ano, msg).
2. Front faz `POST /api/contact`. A rota valida nome (mín 2 chars, com letra) e
   email (regex), e salva via `addContact()` em `.data/contacts.json`.
3. Time TPC entra em `/admin/contatos` (Basic Auth) e vê os leads ordenados por
   data, com contagem de pendentes.
4. Pelas server actions (`actions.ts`), o time aceita/recusa e dispara email de
   resposta montado em `lib/email-template.ts`.

Estados do lead (`ContactStatus`): `pending` | `accepted` | `rejected`.

> Hoje **não há serviço de email integrado** (sem Resend/Nodemailer nas deps). O
> template existe; o envio real precisa de provider. Storage é arquivo plano, sem
> banco — ver "Próximos passos".

---

## 9. Integração com o TPC Painel (importante)

A landing e o painel foram desenhados pra trabalhar juntos. O ponto de conexão
planejado:

- O painel expõe `POST /leads` (rota pública, protegida por token compartilhado
  `X-Lead-Token` = `LEADS_INGEST_TOKEN`). A spec do painel (`admin-leads.md`)
  prevê que **a landing POSTe o lead direto na API do painel** em vez de só
  salvar local, e o time responda pelo painel admin (modelo `Lead`,
  fluxo NEW → REPLIED → ARCHIVED).
- **Estado atual**: a landing ainda persiste localmente em
  `.data/contacts.json` e tem seu próprio `/admin/contatos`. A migração do
  ingest pra API do painel é o trabalho de costura entre os dois repos.
- O painel também consome o **catálogo público** (`/servicos`,
  `/remap-services`, `/pacotes`) que pode alimentar conteúdo dinâmico na landing
  no futuro.

Quando for ligar de fato: a landing manda `name`, `email`, `phone`, `vehicle`,
`year`, `message` no body + header `X-Lead-Token`. Sem token, 401.

---

## 10. Como rodar

```bash
# 1. Instalar
pnpm install        # ou npm/yarn

# 2. Modelo 3D (opcional, mas o Study fica melhor com ele)
mkdir -p public/models
cp /caminho/SportsCar.fbx public/models/sportscar.fbx

# 3. Dev
pnpm dev            # http://localhost:3000

# Build de produção
pnpm build && pnpm start
```

Env relevante:
- `ADMIN_PASSWORD` — protege `/admin/*`. Sem ela, o admin fica aberto.
- (futuro) `LEADS_INGEST_TOKEN` + URL da API do painel pra integrar leads.

Scripts: `dev`, `build`, `start`, `lint`.

---

## 11. Convenções

- **Server Components por padrão**; `'use client'` só com state/effect/handler/
  browser API. Vai descendo a fronteira cliente ao máximo.
- **`next/image` sempre**, nunca `<img>`.
- **Cores via token** (`bg-red`, `text-ink-muted`), nunca hex hardcoded.
- **PT-BR** na copy visível, **inglês** no código.
- **Sem em-dashes** em copy, comentário ou commit (preferência do Lucas). Usa
  vírgula, ponto ou dois-pontos.
- **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`...).
- **Nunca commitar segredo**. `.env` é gitignored, `.data/` também.

---

## 12. Próximos passos sugeridos (do README)

- [ ] Adicionar o FBX em `public/models/sportscar.fbx` e calibrar escala.
- [ ] Integrar provider de email real (Resend/EmailJS) pro fluxo de leads.
- [ ] Ligar o ingest de leads na API do TPC Painel (`POST /leads`).
- [ ] Configurar deploy (Vercel) + Open Graph image.
- [ ] Trocar Google Fonts CDN por `next/font/google`.
- [ ] Avaliar Lenis pra smooth scroll.
- [ ] Adicionar analytics (GA/Plausible) e Sentry.

---

## 13. Onde encontrar mais

- **Setup detalhado e customização 3D**: `README.md`.
- **Dados do negócio**: `lib/business.ts`.
- **App irmão (carteira de pontos)**: repositório `scrylk/tpc-painel`.
