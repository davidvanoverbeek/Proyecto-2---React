# 🎬 MovieHub

MovieHub es una aplicación web desarrollada con React que permite descubrir, explorar y guardar películas favoritas mediante la API de The Movie Database (TMDB).

El proyecto ha sido desarrollado como parte del Proyecto 2 de ReactJS, aplicando los principales conceptos de desarrollo de aplicaciones modernas con React.

## 🚀 Funcionalidades

- Visualización de películas populares.
- Consulta de películas en tendencia.
- Búsqueda de películas mediante un formulario validado.
- Visualización de información detallada de cada película.
- Sistema para añadir y eliminar películas de favoritos.
- Persistencia de favoritos mediante LocalStorage.
- Navegación entre páginas mediante React Router.
- Diseño responsive adaptable a diferentes dispositivos.
- Página personalizada para rutas no encontradas.

## 🛠️ Tecnologías utilizadas

- React
- Vite
- JavaScript
- React Router DOM
- React Hook Form
- Context API
- React Hooks (`useState`, `useEffect`, `useContext`, `useMemo`)
- Lucide React
- CSS3
- TMDB API

## 📁 Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── MovieCard.jsx
│   ├── MovieGrid.jsx
│   ├── SearchBar.jsx
│   └── Loader.jsx
├── context/
│   └── FavoritesContext.jsx
├── hooks/
│   └── useMovies.js
├── pages/
│   ├── Home.jsx
│   ├── Explore.jsx
│   ├── MovieDetails.jsx
│   ├── Favorites.jsx
│   └── NotFound.jsx
├── services/
│   └── movieService.js
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## ⚙️ Instalación

Para ejecutar el proyecto localmente:

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Entrar en la carpeta:

```bash
cd MovieHub
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto y añadir:

```env
VITE_TMDB_API_KEY=TU_API_KEY
```

5. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

## 🔑 API utilizada

La aplicación utiliza la API de [The Movie Database (TMDB)](https://www.themoviedb.org/).

Es necesario obtener una API Key para poder realizar las peticiones.

## 📱 Diseño responsive

La aplicación está diseñada para adaptarse a:

- Ordenadores.
- Tablets.
- Teléfonos móviles.

## 📚 Objetivos del proyecto

Este proyecto permite aplicar conocimientos sobre:

- Creación de componentes reutilizables.
- Gestión de estados en React.
- Efectos y peticiones asíncronas.
- Gestión global del estado mediante Context API.
- Creación de Custom Hooks.
- Navegación entre rutas.
- Validación de formularios.
- Consumo de APIs externas.

## 🎥 Créditos

This product uses the TMDB API but is not endorsed or certified by TMDB.

Los datos y las imágenes de películas utilizados en esta aplicación proceden de The Movie Database (TMDB).

## 👨‍💻 Autor

Desarrollado como parte del Proyecto 2 - ReactJS.