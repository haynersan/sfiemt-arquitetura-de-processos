
name: Publicar no GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          path: vault

      - uses: actions/checkout@v4
        with:
          repository: jackyzha0/quartz
          ref: v4
          path: quartz

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Instalar Quartz
        working-directory: quartz
        run: npm ci

      - name: Copiar conteúdo do vault
        run: |
          rm -rf quartz/content && mkdir quartz/content
          rsync -a --exclude='.obsidian' --exclude='.git' --exclude='.github' \
                   --exclude='.DS_Store' --exclude='AGENTS.md' vault/ quartz/content/
          [ -f quartz/content/index.md ] || cp vault/README.md quartz/content/index.md

      - name: Configurar Quartz
        working-directory: quartz
        run: |
          sed -i 's|baseUrl: ".*"|baseUrl: "haynersan.github.io/sfiemt-arquitetura-de-processos"|' quartz.config.ts
          sed -i 's|pageTitle: ".*"|pageTitle: "Arquitetura de Processos SFIEMT"|' quartz.config.ts
          sed -i 's|locale: ".*"|locale: "pt-BR"|' quartz.config.ts

      - name: Gerar site
        working-directory: quartz
        run: npx quartz build

      - uses: actions/upload-pages-artifact@v3
        with:
          path: quartz/public

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4