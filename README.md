# Fotoblog

Filter a photo journal by title or category.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

Credits and licensing are linked under each image. Additional images selected in the browser stay on the device.

## Project structure

Page content stays in the document. Styles and bundled images are served from assets. Interactive behavior lives in src/ui.

## Verification

Open the page through the local server and check the layout at desktop and mobile widths.

<!-- fluxo -->
## Fluxo da aplicação

A pesquisa por Busan reduz a galeria a uma foto. Apague a busca para recuperar a coleção.

**1. Galeria completa**

![Galeria completa](docs/fluxo/1.png)

**2. Resultado da pesquisa por Busan**

![Resultado da pesquisa por Busan](docs/fluxo/2.png)
<!-- /fluxo -->
