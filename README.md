# Vue 3 Pokemons & TanStack Query Guide

Este proyecto es una aplicación moderna de Vue 3 construida con **TypeScript** y **Vite**, enfocada en el manejo eficiente de datos utilizando **TanStack Query (Vue Query)**. Incluye ejemplos prácticos de consumo de APIs externas (PokéAPI) y una mini-API local para ejercicios CRUD.

## 🚀 Características

- **Vue 3 (Composition API)**: Uso de patrones modernos y reactividad nativa.
- **TanStack Query v5**: Implementación de fetching, caching, sincronización de estado y mutaciones.
- **TypeScript**: Tipado estricto para una mejor experiencia de desarrollo y robustez.
- **JSON Server**: Backend local para simular persistencia de datos (Todos).
- **Vue Router**: Sistema de navegación robusto y organizado por módulos.
- **Axios**: Cliente HTTP para las peticiones al backend.

## 🛠️ Tecnologías Utilizadas

- [Vue.js 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Axios](https://axios-http.com/)
- [JSON Server](https://github.com/typicode/json-server)

## 📋 Requisitos Previos

- [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
- [NPM](https://www.npmjs.com/) o [Yarn](https://yarnpkg.com/)

## 🔧 Instalación

1. Clona el repositorio:

   ```bash
   git clone <url-del-repositorio>
   ```

2. Entra al directorio del proyecto:

   ```bash
   cd vue-ts-pokemon
   ```

3. Instala las dependencias:
   ```bash
   npm install
   ```

## 🚀 Cómo Levantar el Proyecto

Para que la aplicación funcione correctamente, necesitas levantar tanto el backend local como el servidor de desarrollo de Vite.

### 1. Levantar el Backend Local (JSON Server)

Este proyecto utiliza `db.json` como base de datos local. Debes ejecutar el siguiente comando en una terminal:

```bash
npm run backend
```

_Esto iniciará un servidor en `http://localhost:3001`._

### 2. Levantar el Servidor de Desarrollo (Vite)

En otra terminal, ejecuta el servidor de Vue:

```bash
npm run dev
```

_Por defecto, la aplicación estará disponible en `http://localhost:5173`._

## 📜 Scripts Disponibles

| Script               | Descripción                                                             |
| :------------------- | :---------------------------------------------------------------------- |
| `npm run dev`        | Inicia el servidor de desarrollo de Vite.                               |
| `npm run backend`    | Levanta el servidor local de JSON Server (`db.json`) en el puerto 3001. |
| `npm run build`      | Compila el proyecto para producción.                                    |
| `npm run lint`       | Ejecuta el linter (ESLint) para corregir errores de estilo.             |
| `npm run type-check` | Verifica que no haya errores de TypeScript.                             |
| `npm run format`     | Aplica el formato de Prettier a todo el código fuente.                  |

## 📁 Estructura del Proyecto

- `src/pokemons`: Módulo dedicado a la visualización y búsqueda de Pokémons.
- `src/tanstack-guide`: Guía práctica y ejemplos de implementación de TanStack Query.
- `src/api`: Configuración de instancias de Axios.
- `src/interfaces`: Definiciones de tipos y contratos de datos.
- `db.json`: Archivo de base de datos para el servidor local.

---

Proyecto desarrollado como parte del curso de Vue.js con TypeScript.
