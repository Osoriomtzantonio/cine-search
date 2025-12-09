# Instrucciones para Alojar en GitHub y GitHub Pages

## Paso 1: Verificar Git

Verifica que tengas git instalado:
```bash
git --version
```

Si no lo tienes, descargalo de: https://git-scm.com/

## Paso 2: Configurar Git (solo la primera vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

## Paso 3: Crear Repositorio en GitHub

1. Ve a: https://github.com/
2. Inicia sesión (o crea cuenta si no tienes)
3. Click en el botón verde "New" o "+"
4. Nombre del repositorio: `cine-search`
5. Descripción: "Aplicación web de búsqueda de películas - Angular"
6. Selecciona: Public
7. NO marques "Initialize with README"
8. Click en "Create repository"

## Paso 4: Subir el Código a GitHub

En la terminal, dentro de la carpeta del proyecto:

```bash
# Inicializar repositorio (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Proyecto CineSearch completado"

# Cambiar a rama main
git branch -M main

# Conectar con GitHub (REEMPLAZA 'TU_USUARIO' con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/cine-search.git

# Subir el código
git push -u origin main
```

## Paso 5: Instalar Angular CLI GitHub Pages

```bash
npm install -g angular-cli-ghpages
```

## Paso 6: Hacer Build y Deploy

```bash
# Build del proyecto
ng build --base-href "/cine-search/"

# Deploy a GitHub Pages
npx angular-cli-ghpages --dir=dist/cine-search/browser
```

## Paso 7: Activar GitHub Pages (si es necesario)

1. Ve a tu repositorio en GitHub
2. Click en "Settings" (Configuración)
3. En el menú lateral, click en "Pages"
4. En "Source", selecciona: `gh-pages` branch
5. Click en "Save"

## Paso 8: Obtener tu URL

Tu aplicación estará disponible en:
```
https://TU_USUARIO.github.io/cine-search/
```

Por ejemplo, si tu usuario es "antonio123":
```
https://antonio123.github.io/cine-search/
```

⏱️ **Nota:** Puede tardar 1-2 minutos en estar disponible la primera vez.

---

## Resumen Rápido (Comandos Completos)

```bash
# 1. Inicializar y subir a GitHub
git init
git add .
git commit -m "Proyecto CineSearch completado"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/cine-search.git
git push -u origin main

# 2. Instalar herramienta
npm install -g angular-cli-ghpages

# 3. Deploy
ng build --base-href "/cine-search/"
npx angular-cli-ghpages --dir=dist/cine-search/browser
```

---

## Para Actualizar el Proyecto Después

Si haces cambios y quieres actualizar:

```bash
# 1. Guardar cambios
git add .
git commit -m "Descripción de los cambios"
git push

# 2. Redesplegar
ng build --base-href "/cine-search/"
npx angular-cli-ghpages --dir=dist/cine-search/browser
```

---

## Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/cine-search.git
```

### Error: "gh-pages branch not found"
Vuelve a ejecutar:
```bash
npx angular-cli-ghpages --dir=dist/cine-search/browser
```

### La página muestra en blanco
Verifica que usaste `--base-href "/cine-search/"` en el build.

---

## Tu URL Final

Después de completar todos los pasos, tu aplicación estará en:

**https://TU_USUARIO.github.io/cine-search/**

Esta es la URL que debes poner en tu documentación!
