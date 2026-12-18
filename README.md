# SGI_Projeto24

A mock furniture e-commerce storefront with an interactive three.js product viewer. The layout is styled after a real retailer (La Redoute) as a course exercise. It is not affiliated with that retailer, and nothing can be bought.

Course project for Projeto em Sistemas Gráficos e Interação (SGI), Engenharia Informática, Politécnico de Leiria, 2024/25.

## Team

- Fernando José Videira (FernandoJVideira)
- Eduardo Amado (EdAmado)

## Features

- Catalogue page (`index.html`) with a product grid.
- Product details page (`details.html?id=<product>`) filled from `json/<product>.json`, with an image carousel (`json/<product>_imgs.json`).
- 2D/3D toggle: switches the carousel for a three.js canvas showing the product's glTF model.
- Orbit camera controls (rotate, zoom, pan) on the 3D model.
- Colour selection for the lamp: the lamp shade texture can be swapped (zebra, orange, grey, red, emerald). The cabinet has no colour options.
- Part animations in 3D, picked from a dropdown (for example the cabinet door and drawer, the lamp arms and support).

## Running it

Requires Node.js and npm.

```sh
npm ci
npx serve .          # or: python3 -m http.server 8000
```

Open `/index.html` on the address the server prints (for example `http://localhost:8000/index.html`).

Serve the repository root. three.js is imported from `/node_modules/three` through an importmap, so the server must be rooted at the repo root. Opening the HTML files directly (`file://`) does not work, because the pages use `fetch` and ES modules.

Products with 3D models:

- `details.html?id=cand`: table lamp
- `details.html?id=armario`: kitchen cabinet

## Structure

```
index.html        catalogue page
details.html      product details and 3D viewer
json/             product data and image lists
public/css/       stylesheets
public/imgs/      images, textures, 2D/3D icons
public/js/        script.js, threejs.js, modelDetails.js
public/models/    glTF models (cand, armario)
docs/             project report
```

## Known limitations

- Most catalogue cards are static placeholders; only two products have a details page with data.
- Only two products have 3D models.
- Product images are large PNGs (9 to 12 MB each), so the repository is about 90 MB.
- Bootstrap and fonts load from CDNs, so internet access is needed.

## Report

[docs/relatorio_SGI_24-25.docx](docs/relatorio_SGI_24-25.docx)
