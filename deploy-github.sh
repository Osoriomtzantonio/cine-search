#!/bin/bash

echo "=========================================="
echo "  Deploy CineSearch a GitHub Pages"
echo "=========================================="
echo ""

# Solicitar usuario de GitHub
read -p "Ingresa tu usuario de GitHub: " GITHUB_USER

echo ""
echo "Inicializando repositorio Git..."
git init

echo "Agregando archivos..."
git add .

echo "Haciendo commit..."
git commit -m "Proyecto CineSearch - Aplicación de búsqueda de películas con Angular"

echo "Configurando rama main..."
git branch -M main

echo "Conectando con GitHub..."
git remote add origin https://github.com/$GITHUB_USER/cine-search.git

echo "Subiendo código a GitHub..."
git push -u origin main

echo ""
echo "✅ Código subido a GitHub exitosamente!"
echo ""
echo "Instalando angular-cli-ghpages..."
npm install -g angular-cli-ghpages

echo ""
echo "Haciendo build del proyecto..."
ng build --base-href "/cine-search/"

echo ""
echo "Desplegando a GitHub Pages..."
npx angular-cli-ghpages --dir=dist/cine-search/browser

echo ""
echo "=========================================="
echo "  ✅ DEPLOY COMPLETADO!"
echo "=========================================="
echo ""
echo "Tu aplicación estará disponible en:"
echo "https://$GITHUB_USER.github.io/cine-search/"
echo ""
echo "Puede tardar 1-2 minutos en estar disponible."
echo ""
