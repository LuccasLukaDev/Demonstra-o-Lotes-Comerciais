# Pacaembu - Lotes Comerciais (site demonstrativo)

Projeto React + Vite, pronto para deploy no Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy no Vercel

1. Suba esta pasta para um repositório no GitHub (ou use `vercel` na CLI).
2. No Vercel, clique em **Add New > Project** e importe o repositório.
3. O Vercel detecta o Vite automaticamente:
   - Build Command: `npm run build`
   - Output Directory: `dist`

## Personalizar

- Telefone, links e textos dos cards: `src/data.js`
- Cores e animações: `src/styles.css` (variáveis no topo)
- Fotos: `public/images/` (recortadas do panfleto; troque por fotos reais quando tiver)
