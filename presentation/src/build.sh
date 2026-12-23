#!/bin/sh
# Rebuild FYP_3D_Presentation.html. Run from presentation/:  npm i three esbuild && sh src/build.sh
set -e
npx esbuild src/app.js --bundle --minify --format=iife --legal-comments=inline --outfile=src/.bundle.js
node -e 'const f=require("fs");const js=f.readFileSync("src/.bundle.js","utf8").replace(/<\/script/gi,"<\\/script");f.writeFileSync("FYP_3D_Presentation.html",f.readFileSync("src/template.html","utf8").replace("/*APP*/",()=>js))'
rm src/.bundle.js
