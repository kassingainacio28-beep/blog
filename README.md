# Terra, Mar e Rodas — Tômbwa · Namibe

Blog autêntico com três vozes: **Celestina Kapoyoyo** (Gastronomia), **Marisa Noé** (Desporto) e **José Díque** (Turismo).

## Estrutura (estático puro — não precisa de servidor)

```
terra-mar-rodas/
├── index.html        # HTML + CSS + JS embutidos (tudo em um)
├── imagens/          # 15 fotografias (referenciadas por link)
└── server.js         # Servidor local opcional (só para preview)
```

O site é **100% estático**: HTML, CSS e JavaScript estão embutidos no `index.html`, e as imagens são buscadas por links relativos (`imagens/...`). Não há dependência de backend — pode ser hospedado em qualquer serviço de estática (Vercel, Netlify, GitHub Pages, etc.).

## Como hospedar na Vercel

1. Enviar este projeto para o Vercel (git clone ou upload dos arquivos).
2. O Vercel serve a raiz do projeto automaticamente — o `index.html` será a página principal.
3. A pasta `imagens/` é servida em `/imagens/...` automaticamente.
4. Sem configuração especial necessária. O build é estático.

> O `server.js` é apenas um servidor local opcional para testar em `http://localhost:4321`. **Não é necessário para a hospedagem** — a Vercel serve os arquivos estáticos diretamente.

## Estrutura da pasta para deployment

- `index.html` — página principal (com CSS e JS embutidos).
- `imagens/` — todas as imagens, referenciadas por links relativos (ex.: `imagens/turismo-2.jpg`).

## Funcionalidades

- **Três vozes** em primeira pessoa: Celestina, Marisa e José narram seus mundos.
- **Popup "Ler mais"**: cada artigo principal tem um popup com o texto completo (fecha com ✕, clicando fora ou com Esc).
- **Galeria** com as 15 fotografias do arquivo da equipa.
- **Totalmente responsivo** (mobile, tablet e desktop).
