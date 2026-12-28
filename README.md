# Portfólio — Ana Frontzek

Site: https://anafrontzek.com/

Site estático (HTML/CSS/JS puro), pronto para o GitHub Pages.

## Páginas
| Endereço | Conteúdo | Textos em |
|---|---|---|
| `/` | abertura, marcas, destaques, caminhos, director's cut | `seo/secoes/` |
| `/trabalhos/` | índice completo com filtros | `seo/secoes/indice.html` |
| `/parcerias/` | Para marcas: métricas, publis, cases, entregas | `seo/secoes/para-marcas.html` e números em `marcas.js` |
| `/gravacao-de-videoaulas/` | videoaulas | `seo/secoes/videoaulas.html` e `seo/servicos.mjs` |
| `/sobre/` · `/contato/` | sobre · formulário | `seo/secoes/` |

**Depois de editar qualquer arquivo, rode `node seo/build.mjs`.** Os `index.html` são gerados: não edite à mão.

## Arquivos
- `data.js` — **todos os trabalhos** · `aspect.js` — proporção dos vídeos
- `site.css` / `site.js` — visual e comportamento comuns (inclui a tradução EN e os números de cada post, `IG`)
- `marcas.css` / `marcas.js` — só da página Para marcas
- O build troca sozinho o `?v=` dos arquivos quando eles mudam.

## SEO (Google)
- **Sempre que mudar o `data.js`, rode `node seo/build.mjs`** e suba tudo junto. Ele recria as páginas que o Google lê: `/trabalho/<slug>/`, `/trabalhos/`, as páginas de serviço, `sitemap.xml`, `robots.txt` e `404.html`.
- Textos das páginas de serviço: `seo/servicos.mjs`. Visual: `seo/pagina.css`.
- Não edite à mão os arquivos gerados: a próxima execução sobrescreve.
- Propostas, valores, roteiros e rascunhos ficam com `noindex` e fora do sitemap. Não liste essas pastas no `robots.txt`: ele é público e, bloqueadas ali, o Google não conseguiria ler o `noindex`.

## Como editar um trabalho
Cada linha em `data.js` é:
```
["slug", "Título", "Ano", "capa", ["idVideo1","idVideo2"], ["foto1","foto2"], "Descrição", 1]
```
- O `1` no final marca o trabalho como **destaque** na home (tire para remover).
- A ordem das linhas é a ordem do índice.
- Vídeo: pode ser um ID do player da Adobe ou uma URL completa de embed (YouTube: `https://www.youtube.com/embed/ID`, Vimeo: `https://player.vimeo.com/video/ID`).
- Imagem: nome do arquivo no CDN do Adobe Portfolio ou uma URL completa (ex.: `img/minha-foto.jpg` se você subir as imagens no repositório).

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `portfolio`) e envie estes arquivos.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `root`.
3. Domínio próprio: em Settings → Pages → Custom domain, coloque o domínio (ex.: `anafrontzek.com.br`).
   No painel do domínio (Registro.br, GoDaddy etc.) crie:
   - 4 registros **A** para `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 registro **CNAME** para `www` → `SEU-USUARIO.github.io`
4. Depois que propagar, marque **Enforce HTTPS**.

## Importante
As capas, fotos e vídeos ainda são carregados do Adobe Portfolio/Behance.
Se um dia você cancelar o Adobe Portfolio, eles somem do site — antes disso, suba as imagens
para a pasta `img/` do repositório e os vídeos no YouTube/Vimeo e troque os links no `data.js`.
