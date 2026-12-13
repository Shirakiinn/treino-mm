#!/bin/bash
# Gera o pacote de conteúdo (dist/bundle.zip + dist/version.json) que o app baixa sozinho.
# Uso: scripts/publicar.sh "o que mudou"   (a versão sobe 1 a cada publicação)
set -e
cd "$(dirname "$0")/.."
NOTES="${1:-Conteúdo atualizado}"
PREV=$(node -e "try{console.log(require('./dist/version.json').version)}catch(e){console.log(0)}")
V=${VERSION:-$((PREV+1))}
node scripts/build-web.mjs "$V" "$NOTES"
mkdir -p dist && rm -f dist/bundle.zip
(cd www && zip -q -r -X ../dist/bundle.zip .)
node -e "
const v=require('./www/version.json');
v.zip='bundle.zip'; v.minShell=3;
v.apk='https://github.com/Shirakiinn/treino-mm/raw/main/dist/treino-mm.apk';
require('fs').writeFileSync('dist/version.json',JSON.stringify(v,null,1)+'\n');"
rm -rf docs && cp -r www docs && touch docs/.nojekyll
echo "dist v$V pronto: $(du -h dist/bundle.zip | cut -f1)"
