# TPC Performance — Landing Page

Landing page da TPC Performance (Thomas Power Chip) construída em Next.js 15 com App Router, TypeScript, Tailwind 3 e React Three Fiber pra integração 3D.

## Stack

- **Next.js 15** com App Router e React 19 RC
- **TypeScript** strict mode
- **Tailwind 3** com tokens customizados da paleta TPC
- **React Three Fiber** + **@react-three/drei** pra 3D
- **Geist** (Vercel) como família única via Google Fonts

## Setup

```bash
# 1. Instalar dependências
pnpm install
# ou: npm install / yarn install

# 2. Adicionar o modelo 3D
# Copia o SportsCar.fbx pra public/models/sportscar.fbx (lowercase)
mkdir -p public/models
cp /caminho/pro/SportsCar.fbx public/models/sportscar.fbx

# 3. Rodar
pnpm dev
```

Abre `http://localhost:3000` e a landing tá no ar.

## Estrutura

```
tpc-performance/
├── app/
│   ├── globals.css           # Design system + animações globais
│   ├── layout.tsx            # Root layout, metadata, fontes
│   └── page.tsx              # Composição da landing
├── components/
│   ├── landing/
│   │   ├── Preloader.tsx     # Tela de loading (00% → 100%)
│   │   ├── Nav.tsx           # Nav fixo no topo
│   │   ├── Hero.tsx          # Hero com carro silhueta + headline
│   │   ├── HeroCar.tsx       # SVG supercar do hero
│   │   ├── Study.tsx         # Cards flutuantes + R3F mount
│   │   ├── CarScene.tsx      # R3F Canvas com FBX loader
│   │   ├── Numbers.tsx       # 3 stats animados
│   │   ├── Device.tsx        # Seção OBD-II + drag pill
│   │   ├── Process.tsx       # 4 passos
│   │   ├── Testimonial.tsx   # Quote + stats antes/depois
│   │   ├── Footer.tsx        # Footer minimal
│   │   ├── CtaBar.tsx        # Pílula coral fixa no rodapé
│   │   └── ScrollDot.tsx     # Marcador vermelho lateral
│   └── ui/
│       └── Logo.tsx          # Logo SVG da TPC
├── lib/
│   └── hooks/
│       ├── useScrollProgress.ts  # 0-1 scroll progress
│       ├── useReveal.ts          # IntersectionObserver wrapper
│       └── useCounter.ts         # Counter animado
└── public/
    └── models/
        └── sportscar.fbx     # Adicionar manualmente
```

## Paleta (extraída da logo)

| Token | Valor | Uso |
|-------|-------|-----|
| `bg` | `#000000` | Fundo principal |
| `bg-surface` | `#0a0a0a` | Cards, superfícies sutis |
| `bg-elevated` | `#141414` | Superfícies elevadas |
| `ink` | `#ebebeb` | Texto primário |
| `ink-muted` | `#888888` | Texto secundário |
| `ink-subtle` | `#555555` | Texto terciário |
| `red` | `#e1261c` | Acento primário (logo) |
| `red-dark` | `#a41b14` | Acento secundário (listras logo) |
| `line` | `rgba(255,255,255,0.08)` | Bordas sutis |
| `line-strong` | `rgba(255,255,255,0.15)` | Bordas hover |

Todos definidos em `tailwind.config.ts` e usáveis como `bg-red`, `text-ink-muted`, `border-line`, etc.

## Customização rápida

### Logo

A logo é recriada como SVG em `components/ui/Logo.tsx`. Se preferir usar o PNG original:

1. Copia o PNG pra `public/logo.png`
2. Em `Logo.tsx`, substitui o `<svg>` por `<Image src="/logo.png" alt="TPC Performance" width={W} height={H} />`

### CarScene (R3F)

O componente está em `components/landing/CarScene.tsx`. Parâmetros tunáveis:

```tsx
<CarScene
  scrollProgress={progress}   // 0-1, vem do useScrollProgress
  modelScale={0.012}          // ajustar se carro vier grande/pequeno demais
  yOffset={-0.55}             // posição vertical (negativo = pra baixo)
/>
```

Pra calibrar com slider ao vivo, instala Leva:

```bash
pnpm add leva
```

E usa no Study.tsx temporariamente:

```tsx
import { useControls } from 'leva'

const { scale, yOffset } = useControls({
  scale: { value: 0.012, min: 0.001, max: 0.05, step: 0.001 },
  yOffset: { value: -0.55, min: -2, max: 1, step: 0.05 },
})

<CarScene scrollProgress={p} modelScale={scale} yOffset={yOffset} />
```

Depois de encontrar os valores, hardcoda e remove o Leva.

### Lighting

Em `CarScene.tsx` o preset HDRI é `'warehouse'`. Outras opções gratuitas via drei: `studio`, `sunset`, `dawn`, `night`, `forest`, `apartment`, `city`, `park`, `lobby`. Pra automotive premium, `warehouse` ou `studio` são as melhores.

## Atribuição do modelo 3D

Se o `License.txt` do pack que tu baixou for **CC-BY**, adiciona crédito no Footer. Sugestão:

```tsx
// Em Footer.tsx, dentro do bloco "Empresa" ou em uma linha extra antes do footer-bot:
<p className="font-mono text-[10px] text-ink-subtle">
  3D model &quot;SportsCar&quot; por [autor] via Quaternius/Kenney, licenciado sob CC-BY 4.0.
</p>
```

Se for **CC0**, não precisa.

## Próximos passos sugeridos

- [ ] Adicionar o FBX em `public/models/sportscar.fbx` e calibrar `modelScale`/`yOffset`
- [ ] Substituir os números do depoimento por dados reais quando tiver
- [ ] Adicionar e-mail e WhatsApp reais nos botões
- [ ] Configurar Vercel deploy (ou hosting de preferência)
- [ ] Adicionar Open Graph image em `app/opengraph-image.png`
- [ ] Implementar form de contato real (Resend, EmailJS, ou similar)
- [ ] Considerar Lenis pra smooth scroll mais elegante (`pnpm add lenis`)
- [ ] Trocar Google Fonts CDN por `next/font/google` pra otimização

## Build de produção

```bash
pnpm build
pnpm start
```

Roda em `http://localhost:3000`. Bundle resultante: ~200KB JS inicial (sem o modelo 3D, que carrega sob demanda no Study section).
