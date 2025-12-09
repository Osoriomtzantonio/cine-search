# CineSearch - Aplicacion Web de Busqueda y Gestion de Peliculas y Series

Proyecto desarrollado con Angular 21 para el curso de Desarrollo de Software Frontend II.

## Descripcion

CineSearch es una aplicacion web moderna y responsiva que permite a los usuarios buscar, explorar y gestionar peliculas y series. La aplicacion funciona con datos de ejemplo e imagenes para demostrar todas las funcionalidades sin necesidad de configurar APIs externas.

## Caracteristicas

- Busqueda en tiempo real de peliculas
- Visualizacion de peliculas populares, mejor calificadas y proximos estrenos
- Sistema de filtros por categorias
- Detalles completos de cada pelicula (sinopsis, calificacion, generos, reparto)
- Sistema de favoritos con almacenamiento local (localStorage)
- Diseno completamente responsivo (movil, tablet, escritorio)
- Interfaz moderna con gradientes y animaciones
- Navegacion intuitiva con Angular Router
- Funciona sin necesidad de API keys

## Tecnologias Utilizadas

- **Angular 21**: Framework principal
- **TypeScript**: Lenguaje de programacion
- **CSS3**: Estilos con Flexbox y Grid
- **RxJS**: Manejo de datos reactivos
- **LocalStorage**: Almacenamiento de favoritos
- **Unsplash & Pravatar**: Imagenes de ejemplo

## Requisitos Previos

- Node.js (v18 o superior)
- npm (v8 o superior)
- Angular CLI (v21 o superior)

## Instalacion y Ejecucion

1. Navegar al directorio del proyecto:
```bash
cd cine-search
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
ng serve
```

4. Abrir el navegador en: `http://localhost:4200/`

## Build para Produccion

```bash
ng build --configuration production
```

Los archivos optimizados estaran en la carpeta `dist/cine-search/browser/`

## Estructura del Proyecto

```
src/app/
├── components/
│   ├── header/           # Barra de navegacion
│   ├── search-bar/       # Barra de busqueda
│   ├── movie-card/       # Tarjeta de pelicula
│   └── movie-list/       # Lista de peliculas
├── pages/
│   ├── home/            # Pagina principal
│   ├── movie-detail/    # Detalles de pelicula
│   └── favorites/       # Pagina de favoritos
├── services/
│   ├── tmdb.ts          # Servicio de datos (mock)
│   └── favorites.ts     # Servicio de favoritos
├── models/
│   └── movie.model.ts   # Modelos e interfaces
└── app.routes.ts        # Configuracion de rutas
```

## Funcionalidades Implementadas

### 1. Pagina Principal (Home)
- Muestra peliculas populares por defecto
- Tabs para cambiar entre categorias:
  - Populares
  - Mejor Calificadas
  - Proximos Estrenos
- Barra de busqueda funcional
- Grid responsivo de peliculas

### 2. Busqueda
- Busqueda en tiempo real
- Filtrado por titulo de pelicula
- Se limpia automaticamente al borrar el texto
- Resultados instantaneos

### 3. Detalles de Pelicula
- Informacion completa: sinopsis, calificacion, generos
- Imagen de fondo (backdrop)
- Reparto principal con fotos
- Boton para agregar/quitar de favoritos
- Diseño atractivo con overlays

### 4. Favoritos
- Lista de peliculas favoritas guardadas
- Almacenamiento persistente con localStorage
- Opcion para limpiar todos los favoritos
- Estado vacio con mensaje amigable
- Boton para explorar contenido

### 5. Diseno Responsivo
- Mobile First approach
- Media queries para tablets (768px)
- Media queries para moviles (480px)
- Imagenes responsivas con lazy loading
- Grid adaptativo segun pantalla

## Criterios de Evaluacion Cumplidos

- ✅ Creacion correcta del proyecto Angular (10%)
- ✅ Estructura de carpetas organizada (5%)
- ✅ Componentizacion adecuada (5%)
- ✅ Selectores y nombres coherentes (5%)
- ✅ Uso de Flexbox y Grid (15%)
- ✅ Aplicacion de media queries (15%)
- ✅ Adaptabilidad visual (10%)
- ✅ Elementos (imagenes) responsivos (15%)
- ✅ Diseno visual atractivo (10%)
- ✅ Funcionalidad completa (10%)

## Deploy / Alojamiento

### Opcion Rapida: Vercel

```bash
npm install -g vercel
vercel login
vercel
```

Tu aplicacion estara disponible en una URL como:
`https://cine-search-xxxxx.vercel.app`

### Otras Opciones:
- **Netlify**: Drag & drop de la carpeta dist/
- **GitHub Pages**: Con angular-cli-ghpages
- **Firebase Hosting**: Con firebase-tools

## Autor

Antonio Osorio Martinez
Grupo: 09IDESVA
Asignatura: Desarrollo de Software Frontend II
Centro de Estudios Superiores del Noroeste (CESUN)

## Fecha

Noviembre 2025

## Notas

Este proyecto usa datos e imagenes de ejemplo para funcionar sin necesidad de configurar APIs externas. Todas las funcionalidades son completamente operativas y demuestran las capacidades de Angular y las mejores practicas de desarrollo frontend.
