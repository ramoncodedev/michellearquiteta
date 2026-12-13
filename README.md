# Site Michelle Padilha Arquitetura

React (JSX) + Vite, React Router, Framer Motion e Lenis. A maquete 3D (`src/three/`) saiu da home a pedido; o código fica guardado, sem ser carregado.
Referência de estrutura e animação: https://leafline-studio-wbs.framer.website/
Referência da hero: https://arquitetothiagobezerra.vercel.app/

## Rodar

```powershell
npm install
```

```powershell
npm run dev
```

Abre em http://localhost:5190. `npm run build` gera `dist/`; `npm run imagem` refaz as imagens WebP a partir de `_originais/`.
Para importar uma foto nova:

```powershell
npm run imagem -- C:\fotos\nova.jpg
```

## Domínio

Defina `SITE_URL` (veja `.env.example`) antes de publicar. O build usa esse valor no canonical, na og:image,
no `sitemap.xml` e no `robots.txt`, e gera uma página HTML por projeto e a `404.html`.

## Onde editar

| O quê | Arquivo |
|---|---|
| WhatsApp, menu, serviços, processo, FAQ, mostras | `src/data/site.js` |
| Projetos (texto, fotos, ordem) | `src/data/projects.js` |
| Seções da home | `src/sections/` |
| Cores e fontes | `src/styles/base.css` |

## Identidade

Oliva `#31351f` (do ambiente Sementes de Amanhã), champanhe `#e6c985` (do monograma MP), creme `#f5efe4`.
Fontes: Bricolage Grotesque (títulos), Inter Tight (texto), DM Mono (detalhes) e Schibsted Grotesk (só no logo).
O logo do site é um redesenho do monograma que aparece no Instagram: trocar pelo arquivo oficial.

## Pendências para confirmar com a Michelle

- [ ] A divisão das fotos em projetos e os textos de cada um (montados a partir das legendas do Instagram).
- [ ] Etapas do processo, diferenciais, texto "Sobre" em primeira pessoa e respostas do FAQ (redação nossa).
- [ ] Se o salão de evento e o estúdio de pilates são projetos dela (vieram anexados, sem legenda).
- [ ] Autorização e crédito de fotógrafos, artistas e parceiros citados.
- [ ] Logo oficial, número do CAU, e-mail e endereço (se quiser publicar).
- [ ] Depoimentos de clientes (não há nenhum no site).
- [ ] Domínio (preencher `SITE_URL`) e depois o Search Console.
- [ ] O nome do perfil no Instagram está escrito "Aquitetura" (falta o "r").
