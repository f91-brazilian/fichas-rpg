# Fichas de RPG

App de fichas de personagem para **D&D 5e, Vampiro: A Máscara V5, Call of Cthulhu 7e e Alien RPG**, com rolagem de dados, mesa de dados em 3D e guias de cada sistema.

- `index.html` — site com a mesa de dados 3D, o Portal dos Mundos e os guias
- `fichas/` — o app de fichas
- `manifest.webmanifest` e `sw.js` — deixam o app instalável e funcionando offline

## Publicar no GitHub Pages
1. Envie todos estes arquivos para a raiz do repositório (branch `main`).
2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
3. Em 1–2 minutos o app fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Gerar o APK (Android)
Abra https://www.pwabuilder.com, cole o endereço do GitHub Pages e escolha **Android → Generate**.

Bibliotecas incluídas: Preact, Three.js e Cannon.js (licença MIT).
