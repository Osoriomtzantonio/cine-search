# Instrucciones Rapidas - CineSearch

## Para Ejecutar Localmente

1. Abrir terminal en la carpeta del proyecto
2. Ejecutar:
```bash
ng serve
```
3. Abrir navegador en: http://localhost:4200

## Para Obtener una URL Publica (Deploy)

### OPCION 1: Vercel (Mas Rapida - Recomendada)

1. Instalar Vercel:
```bash
npm install -g vercel
```

2. Hacer login:
```bash
vercel login
```
   - Ingresar tu email
   - Confirmar en el correo que te llegue

3. Desplegar:
```bash
vercel --prod
```

4. Tu URL estara lista! Sera algo como:
   `https://cine-search-xxxxx.vercel.app`

### OPCION 2: Netlify Drop (Super Facil)

1. Hacer build:
```bash
ng build
```

2. Ir a: https://app.netlify.com/drop

3. Arrastrar la carpeta: `dist/cine-search/browser`

4. Obtendras una URL instantanea!

### OPCION 3: GitHub Pages

1. Crear repo en GitHub (si no lo tienes)

2. Instalar herramienta:
```bash
npm install -g angular-cli-ghpages
```

3. Build y deploy:
```bash
ng build --base-href "/cine-search/"
npx angular-cli-ghpages --dir=dist/cine-search/browser
```

4. Tu URL sera:
   `https://TU_USUARIO.github.io/cine-search/`

---

## Proyecto Listo Para Presentar

El proyecto ya funciona completamente:
- ✅ No necesita API keys
- ✅ Tiene datos e imagenes de ejemplo
- ✅ Todas las funcionalidades operativas
- ✅ Diseño responsivo completo
- ✅ Listo para desplegar

Solo ejecuta `ng serve` para ver el proyecto funcionando!
