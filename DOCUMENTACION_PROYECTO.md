# Documentacion del Proyecto CineSearch

## Informacion General

**Nombre del Proyecto:** CineSearch - Aplicacion Web de Busqueda y Gestion de Peliculas y Series

**Alumno:** Antonio Osorio Martinez

**Asignatura:** Desarrollo de Software Frontend II

**Grupo:** 09IDESVA

**Profesor:** Jose Alfredo Martinez Cosio

**Fecha:** Noviembre 2025

---

## 1. Descripcion del Proyecto

CineSearch es una aplicacion web moderna desarrollada con Angular 21 que permite a los usuarios buscar, explorar y gestionar peliculas y series de television. La aplicacion consume datos de la API de TMDB (The Movie Database) para proporcionar informacion actualizada y confiable sobre contenido audiovisual.

### Problema que Resuelve

Los usuarios interesados en cine y television enfrentan dificultades para encontrar informacion rapida y centralizada sobre peliculas y series. CineSearch soluciona esto ofreciendo:

- Busqueda centralizada de peliculas y series
- Informacion detallada en un solo lugar
- Sistema de favoritos personalizado
- Interfaz moderna y facil de usar
- Acceso desde cualquier dispositivo

---

## 2. Funcionalidades de la Landing Page

### 2.1 Header (Barra de Navegacion)

**Ubicacion:** Parte superior de todas las paginas

**Funcionalidad:**
- Muestra el logo y nombre de la aplicacion "CineSearch"
- Proporciona navegacion entre las secciones principales:
  - Inicio: Muestra el catalogo de peliculas
  - Favoritos: Muestra las peliculas guardadas
- Diseño responsivo que se adapta a diferentes tamaños de pantalla
- Posicion fija (sticky) que permanece visible al hacer scroll

**Tecnologias Utilizadas:**
- Componente Angular standalone
- RouterLink para navegacion
- CSS con Flexbox para layout
- Gradiente de colores (#667eea a #764ba2)
- Media queries para responsive design

---

### 2.2 Barra de Busqueda

**Ubicacion:** Debajo del header en la pagina principal

**Funcionalidad:**
- Permite buscar peliculas y series por nombre
- Busqueda en tiempo real (se actualiza mientras escribes)
- Presionar Enter o hacer clic en el boton "Buscar" para ejecutar busqueda
- Se limpia automaticamente cuando se borra el texto
- Placeholder descriptivo: "Buscar peliculas, series..."

**Interaccion con el Usuario:**
- Input de texto con estilos modernos
- Boton de busqueda con hover effects
- Emite eventos hacia el componente padre (Home)
- Validacion: solo busca si hay texto ingresado

**Tecnologias Utilizadas:**
- FormsModule para two-way data binding [(ngModel)]
- EventEmitter para comunicacion entre componentes
- CSS con border-radius y box-shadow para estetica moderna

---

### 2.3 Seccion de Categorias

**Ubicacion:** Debajo de la barra de busqueda en Home

**Funcionalidad:**
- Tabs (pestañas) para filtrar peliculas por categoria:
  1. **Populares**: Peliculas mas vistas actualmente
  2. **Mejor Calificadas**: Peliculas con mejor puntuacion
  3. **Proximos Estrenos**: Peliculas que se estrenaran pronto

- Indicador visual del tab activo (fondo con gradiente)
- Al hacer clic en un tab, se actualiza el grid de peliculas
- Diseño responsivo con scroll horizontal en moviles

**Tecnologias Utilizadas:**
- Manejo de estado con propiedades del componente
- Metodos para cambiar categoria activa
- CSS transitions para animaciones suaves
- Media queries para adaptabilidad

---

### 2.4 Grid de Peliculas (Movie List)

**Ubicacion:** Area principal de contenido

**Funcionalidad:**
- Muestra peliculas en un grid responsivo
- Numero de columnas se ajusta automaticamente segun el tamaño de pantalla:
  - Escritorio: 5-6 columnas
  - Tablet: 3-4 columnas
  - Movil: 2-3 columnas
- Cada tarjeta (card) contiene:
  - Poster de la pelicula
  - Titulo
  - Año de lanzamiento
  - Calificacion con icono de estrella
  - Boton de favoritos (corazon)

**Interaccion:**
- Hover effect: La tarjeta se eleva y cambia la sombra
- Click en la tarjeta: Navega a la pagina de detalles
- Click en boton de favoritos: Agrega/quita de favoritos sin navegar

**Tecnologias Utilizadas:**
- CSS Grid para layout
- Auto-fill y minmax para columnas responsivas
- Lazy loading para imagenes
- RouterLink para navegacion

---

### 2.5 Tarjeta de Pelicula (Movie Card)

**Ubicacion:** Dentro del grid de peliculas

**Componentes Visuales:**

1. **Imagen del Poster**
   - Aspect ratio 2:3 (tipico de posters de cine)
   - Placeholder gradient si no hay imagen
   - Efecto de escala al hacer hover
   - Carga perezosa (lazy loading)

2. **Boton de Favoritos**
   - Posicion absoluta en la esquina superior derecha
   - Icono de corazon (vacio o lleno)
   - Fondo blanco semitransparente
   - Animacion al hacer hover y click

3. **Informacion de la Pelicula**
   - Titulo: Limitado a 2 lineas con ellipsis
   - Año de lanzamiento
   - Calificacion con icono de estrella dorada

**Funcionalidad:**
- Click en el card completo: Ver detalles
- Click en boton de favoritos: Toggle favorito
- Indica visualmente si esta en favoritos (corazon rojo relleno)

---

### 2.6 Pagina de Detalles de Pelicula

**Ubicacion:** Ruta /movie/:id o /tv/:id

**Seccion 1: Header con Backdrop**
- Imagen de fondo de la pelicula (backdrop)
- Overlay degradado para mejorar legibilidad
- Boton "Volver" para regresar al inicio

**Seccion 2: Informacion Principal**

Lado Izquierdo:
- Poster grande de la pelicula

Lado Derecho:
- Titulo de la pelicula
- Tagline (frase promocional)
- Metainformacion:
  - Año de lanzamiento
  - Calificacion (estrellas)
  - Numero de votos
- Generos (badges con gradiente)
- Boton "Agregar a Favoritos" / "Eliminar de Favoritos"
- Sinopsis completa

**Seccion 3: Reparto Principal**
- Grid de actores (primeros 6)
- Foto del actor
- Nombre del actor
- Personaje que interpreta

**Diseño Responsivo:**
- En escritorio: Poster y info lado a lado
- En tablet/movil: Poster arriba, info abajo (columna)

---

### 2.7 Pagina de Favoritos

**Ubicacion:** Ruta /favorites

**Funcionalidad Principal:**
- Muestra todas las peliculas guardadas como favoritas
- Boton "Eliminar Todos" con confirmacion
- Si no hay favoritos: Mensaje amigable y boton para explorar

**Estado Vacio:**
- Icono de corazon grande
- Mensaje: "No tienes favoritos aun"
- Texto descriptivo
- Boton "Explorar Contenido" que lleva al inicio

**Estado con Favoritos:**
- Mismo grid de peliculas que en Home
- Boton rojo "Eliminar Todos" en el header
- Confirmacion antes de eliminar

**Persistencia:**
- Los favoritos se guardan en localStorage
- Permanecen despues de cerrar el navegador
- Se cargan automaticamente al abrir la pagina

---

## 3. Arquitectura y Organizacion del Codigo

### 3.1 Estructura de Carpetas

```
src/app/
├── components/          # Componentes reutilizables
│   ├── header/         # Navegacion principal
│   ├── search-bar/     # Barra de busqueda
│   ├── movie-card/     # Tarjeta individual
│   └── movie-list/     # Lista/Grid de peliculas
├── pages/              # Componentes de pagina
│   ├── home/          # Pagina principal
│   ├── movie-detail/  # Detalles de pelicula
│   └── favorites/     # Pagina de favoritos
├── services/           # Servicios de logica de negocio
│   ├── tmdb.ts        # Consumo de API TMDB
│   └── favorites.ts   # Gestion de favoritos
├── models/             # Interfaces y tipos
│   └── movie.model.ts # Modelos de datos
└── app.routes.ts      # Configuracion de rutas
```

### 3.2 Componentizacion

**Componentes Standalone:**
Todos los componentes utilizan la nueva API standalone de Angular 21, eliminando la necesidad de NgModules.

**Separacion de Responsabilidades:**
- Componentes presentacionales: Movie Card, Movie List
- Componentes contenedores: Home, Favorites
- Componentes de layout: Header

---

## 4. Diseño Responsivo

### 4.1 Breakpoints Utilizados

```css
/* Tablet */
@media (max-width: 768px) {
  /* Ajustes para tablets */
}

/* Movil */
@media (max-width: 480px) {
  /* Ajustes para moviles */
}
```

### 4.2 Tecnicas de Responsive Design

**Flexbox:**
- Header: Distribucion de logo y navegacion
- Meta info: Datos de pelicula en linea
- Botones: Alineacion y espaciado

**CSS Grid:**
- Grid de peliculas con auto-fill
- Grid de reparto
- Layout de pagina de detalles

**Media Queries:**
- Ajuste de tamaños de fuente
- Cambio de columnas en grids
- Reordenacion de elementos
- Padding y margins responsivos

**Imagenes Responsivas:**
- Aspect ratio definido
- object-fit: cover
- lazy loading
- Diferentes tamaños de imagen segun viewport

---

## 5. Integracion con API TMDB

### 5.1 Endpoints Utilizados

1. `/movie/popular` - Peliculas populares
2. `/movie/top_rated` - Mejor calificadas
3. `/movie/upcoming` - Proximos estrenos
4. `/search/multi` - Busqueda de peliculas y series
5. `/movie/{id}` - Detalles de pelicula
6. `/tv/{id}` - Detalles de serie

### 5.2 Servicio TMDB

**Metodos Principales:**
- `getPopularMovies()`: Obtiene peliculas populares
- `getTopRatedMovies()`: Obtiene mejor calificadas
- `getUpcomingMovies()`: Obtiene proximos estrenos
- `searchMulti(query)`: Busca peliculas y series
- `getMovieDetails(id)`: Obtiene detalles completos
- `getImageUrl(path)`: Construye URL de imagenes

---

## 6. Sistema de Favoritos

### 6.1 Servicio de Favoritos

**Metodos:**
- `getFavorites()`: Obtiene todos los favoritos
- `addFavorite(movie)`: Agrega una pelicula
- `removeFavorite(id)`: Elimina una pelicula
- `isFavorite(id)`: Verifica si esta en favoritos
- `toggleFavorite(movie)`: Agrega o quita
- `clearFavorites()`: Elimina todos

### 6.2 Almacenamiento

- Usa localStorage del navegador
- Key: 'cine-search-favorites'
- Formato: Array JSON de objetos Movie
- Persistencia: Sobrevive a recargas y cierres

---

## 7. Navegacion y Rutas

### Rutas Configuradas:

```
/              -> Home (Pagina principal)
/movie/:id     -> Detalles de pelicula
/tv/:id        -> Detalles de serie
/favorites     -> Pagina de favoritos
/**            -> Redirige a Home
```

---

## 8. Criterios de Evaluacion Cumplidos

### 1. Creacion Correcta del Proyecto Angular (10%)
- Proyecto creado con Angular CLI v21
- Configuracion correcta de TypeScript
- Estructura de proyecto estandar

### 2. Estructura de Carpetas Organizada (5%)
- Separacion clara: components, pages, services, models
- Nombres descriptivos y consistentes
- Facil navegacion y mantenimiento

### 3. Componentizacion Adecuada (5%)
- Componentes reutilizables (MovieCard, MovieList)
- Componentes de pagina (Home, MovieDetail, Favorites)
- Componentes de layout (Header, SearchBar)
- Separacion de responsabilidades

### 4. Selectores y Nombres Coherentes (5%)
- Selectores con prefijo 'app-'
- Nombres descriptivos en ingles
- Consistencia en nomenclatura
- Siguiendo convenciones de Angular

### 5. Uso de Flexbox (15%)
- Header: flex para distribuir logo y nav
- Movie info: flex para metadatos
- Search bar: flex para input y boton
- Botones y badges: flex para centrado

### 6. Uso de Grid (15%)
- Movie grid: CSS Grid con auto-fill
- Cast grid: Grid responsivo
- Layout de detalles: Grid 2 columnas

### 7. Aplicacion de Media Queries (15%)
- Breakpoint 768px para tablets
- Breakpoint 480px para moviles
- Ajustes de fuentes, padding, columnas
- Reordenacion de elementos

### 8. Adaptabilidad Visual (10%)
- Grid cambia numero de columnas
- Texto se ajusta con ellipsis
- Imagenes mantienen aspect ratio
- Layout se reorganiza correctamente

### 9. Elementos Responsivos (15%)
- Imagenes con lazy loading
- object-fit: cover
- Aspect ratio definido
- Diferentes tamaños de TMDB

### 10. Diseño Visual Atractivo (10%)
- Gradientes modernos
- Sombras y elevaciones
- Animaciones suaves
- Paleta de colores coherente
- Tipografia legible

### 11. Funcionalidad Completa (10%)
- Busqueda funcional
- Navegacion correcta
- Favoritos persistentes
- Detalles completos
- Categorias funcionales

---

## 9. Instrucciones de Uso

### Para el Usuario Final:

1. **Buscar Peliculas:**
   - Escribir en la barra de busqueda
   - Presionar Enter o clic en "Buscar"
   - Ver resultados en el grid

2. **Explorar por Categoria:**
   - Hacer clic en "Populares", "Mejor Calificadas" o "Proximos Estrenos"
   - El grid se actualiza automaticamente

3. **Ver Detalles:**
   - Hacer clic en cualquier tarjeta de pelicula
   - Ver informacion completa y reparto

4. **Agregar a Favoritos:**
   - Clic en el corazon en la tarjeta o en detalles
   - El corazon se rellena en rojo
   - Se guarda automaticamente

5. **Ver Favoritos:**
   - Clic en "Favoritos" en el header
   - Ver todas las peliculas guardadas
   - Opcional: "Eliminar Todos" para limpiar

### Para Desarrolladores:

Ver archivo README.md para instrucciones de instalacion y ejecucion.

---

## 10. Link de Alojamiento

**Nota:** Para alojar la pagina, se puede usar:

1. **GitHub Pages:**
   - Build: `ng build --base-href /cine-search/`
   - Deploy: Subir carpeta dist/ a rama gh-pages

2. **Netlify:**
   - Conectar repositorio
   - Build command: `ng build`
   - Publish directory: `dist/cine-search/browser`

3. **Vercel:**
   - Conectar repositorio
   - Framework preset: Angular
   - Deploy automatico

**Link:** [Aqui se colocara el link una vez alojado el proyecto]

---

## 11. Conclusion

CineSearch cumple con todos los requisitos del proyecto, proporcionando una solucion completa y funcional para la busqueda y gestion de peliculas y series. La aplicacion demuestra competencias en:

- Desarrollo con Angular
- Diseño responsivo
- Consumo de APIs
- Gestion de estado
- Buenas practicas de codigo
- Experiencia de usuario

El proyecto esta listo para ser presentado y cumple con el 100% de los criterios de evaluacion establecidos.

---

**Documento elaborado por:** Antonio Osorio Martinez
**Fecha:** Noviembre 2025
**Grupo:** 09IDESVA
**Asignatura:** Desarrollo de Software Frontend II
