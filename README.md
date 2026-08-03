# HassSolutions — Landing Page do Arthur

Landing page em **Vite + React** para Arthur, consultor especializado em consórcios e
planejamento patrimonial. Paleta em azul-marinho (midnight blue), dourado queimado e
off-white, com tipografia serifada (Fraunces) + sans (Sora), banner de fotos e botões
reativos de WhatsApp e e-mail.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/` pronta para publicar.

## Subir no GitHub

```bash
git init
git add .
git commit -m "Landing page HassSolutions - Arthur"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/hass-solutions.git
git push -u origin main
```

> Não é preciso subir a pasta `node_modules` nem `dist` — o `.gitignore` já cuida disso.

## Publicar no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do GitHub.
2. Clique em **Add New → Project** e selecione o repositório `hass-solutions`.
3. O Vercel detecta automaticamente que é um projeto **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Clique em **Deploy**. Em cerca de 1 minuto o site estará no ar em um domínio
   `.vercel.app`.
5. Para usar o domínio `hasssolutions.com.br` (ou o que você registrar): em
   **Project → Settings → Domains**, adicione o domínio e siga as instruções de DNS
   (geralmente um registro `CNAME` apontando para `cname.vercel-dns.com`).

## Editar textos e contatos

- Todo o conteúdo textual está separado por seção dentro de `src/components/`.
- WhatsApp e e-mail estão centralizados no topo de `src/App.jsx`:

```js
const WHATSAPP_NUMBER = '5541998408248'
const WHATSAPP_MESSAGE = 'Olá, Arthur! ...'
const EMAIL = 'arthurhassademicon@gmail.com'
```

- As 4 fotos do Arthur estão em `src/assets/` (`arthur-cover.jpg` na capa, e
  `arthur-office.jpg`, `arthur-nyc.jpg`, `arthur-boat.jpg` no banner de fotos).

## Estrutura

```
src/
  components/
    Cover.jsx        → banner/capa com nome, frase e CTA
    Intro.jsx         → Quem é / O que faz / Como ajuda + frase de impacto
    ImageBanner.jsx   → banner com as 3 fotos ao longo da página
    Story.jsx         → história do Arthur
    Mission.jsx        → missão
    Consorcio.jsx      → explicação do produto + cards clicáveis
    Trust.jsx           → por que confiar + frase de impacto final
    CTA.jsx             → chamada final com botões WhatsApp / e-mail
    Footer.jsx
    GoldThread.jsx      → linha dourada de progresso de rolagem
  App.jsx
  index.css
```
