# Desserts

Aplicación web de una tienda de postres que permite explorar un catálogo, gestionar un carrito de compras y administrar productos.

El proyecto fue desarrollado como parte de una prueba técnica frontend de tres niveles, incorporando progresivamente nuevas funcionalidades hasta obtener una aplicación funcional con una API local.

**Deploy:** [desserts-phi.vercel.app](https://desserts-phi.vercel.app/)

## Tecnologías

- **React y Vite:** desarrollo de la aplicación.
- **Tailwind CSS:** estilos y diseño responsive.
- **React Router:** navegación entre vistas.
- **Axios:** comunicación con la API.
- **TanStack Query:** gestión del estado del servidor.
- **Zustand:** gestión del estado global del carrito.
- **React Hook Form y Zod:** formularios y validaciones.
- **json-server:** API REST local.
- **Sonner:** notificaciones.
- **ESLint y Prettier:** calidad y formato del código.

## Funcionalidades

- Catálogo de productos con diseño responsive.
- Búsqueda por nombre, filtros por categoría y paginación desde la API.
- Vista de detalle de cada producto.
- Carrito de compras persistente con gestión de cantidades y confirmación de pedido.
- Creación, edición y eliminación de productos.
- Formularios reutilizables con validaciones.
- Carga y compresión de imágenes.
- Modales de confirmación y notificaciones.
- Estados de carga, skeletons, errores y resultados vacíos.

## Instalación

Para ejecutar el proyecto necesita tener instalado Node.js, pnpm y Git.

Clone el repositorio:

```bash
git clone -b nivel-3 https://github.com/PauloQuispe24/desserts.git
cd desserts
```

Instale las dependencias:

```bash
pnpm install
```

## Cómo ejecutar el proyecto

### Entorno local

Inicie la API en una terminal:

```bash
pnpm api
```

En otra terminal, inicie la aplicación:

```bash
pnpm dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3000

### Versión desplegada

El frontend está desplegado en Vercel y se comunica con la API local.

Para utilizar esta versión, mantenga json-server en ejecución mediante `pnpm api` y acceda al enlace del deploy. Si el navegador solicita permiso para acceder a la red local, concédalo.

No es necesario ejecutar `pnpm dev` para utilizar la versión desplegada.

## Scripts disponibles

| Comando             | Descripción                                             |
| ------------------- | ------------------------------------------------------- |
| `pnpm dev`          | Inicia el servidor de desarrollo.                       |
| `pnpm api`          | Inicia la API local.                                    |
| `pnpm build`        | Genera la versión de producción.                        |
| `pnpm preview`      | Permite visualizar la versión de producción localmente. |
| `pnpm lint`         | Revisa el código con ESLint.                            |
| `pnpm format`       | Aplica el formato de Prettier.                          |
| `pnpm format:check` | Comprueba el formato del código.                        |

## Arquitectura

Organicé el proyecto mediante una arquitectura híbrida basada en funcionalidades, separando la lógica propia de cada funcionalidad de los recursos compartidos.

```text
src/
├── assets/
│   ├── fonts/
│   └── icons/
├── components/
│   └── ui/
├── features/
│   ├── cart/
│   │   ├── components/
│   │   └── stores/
│   ├── categories/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   └── products/
│       ├── components/
│       ├── hooks/
│       ├── schemas/
│       ├── services/
│       └── utils/
├── hooks/
├── pages/
├── routes/
├── services/
├── styles/
├── utils/
├── App.jsx
└── main.jsx
```

- **assets:** fuentes e iconos.
- **components:** componentes compartidos.
- **features:** organización de las funcionalidades de productos, categorías y carrito.
- **pages:** vistas principales de la aplicación.
- **routes:** configuración de las rutas.
- **hooks:** lógica reutilizable.
- **services:** comunicación con la API.
- **schemas:** esquemas de validación.
- **stores:** gestión del estado global.
- **styles:** estilos globales.
- **utils:** funciones auxiliares.

## Funcionamiento de la API

La API utiliza json-server y almacena los datos en el archivo `db.json`, ubicado en la raíz del proyecto. Las operaciones de creación, edición y eliminación modifican directamente este archivo.

### Endpoints

| Método | Endpoint        | Descripción             |
| ------ | --------------- | ----------------------- |
| GET    | `/products`     | Obtener productos.      |
| GET    | `/products/:id` | Obtener un producto.    |
| POST   | `/products`     | Crear un producto.      |
| PUT    | `/products/:id` | Actualizar un producto. |
| DELETE | `/products/:id` | Eliminar un producto.   |
| GET    | `/categories`   | Obtener categorías.     |

### Consultas

El listado utiliza parámetros de json-server para realizar las siguientes operaciones desde la API:

| Parámetro       | Función                                         |
| --------------- | ----------------------------------------------- |
| `name:contains` | Búsqueda por nombre.                            |
| `_where`        | Filtrado por categoría.                         |
| `_page`         | Página solicitada.                              |
| `_per_page`     | Cantidad de productos por página (6).           |
| `_embed`        | Relación entre productos y categorías.          |
| `_sort`         | Ordenamiento por fecha de creación descendente. |

También se utiliza un retraso artificial de 1.2 segundos en las consultas de productos para visualizar los estados de carga.

## Decisiones técnicas

### Organización del código

Decidí organizar el código por funcionalidades para facilitar su mantenimiento y evitar que los componentes, hooks y servicios de diferentes funcionalidades se acumulen en una misma carpeta.

### Gestión del estado

Separé el estado según su responsabilidad:

- **Estado local:** React, para elementos como filtros y modales.
- **Estado global:** Zustand, para compartir el carrito entre diferentes vistas.
- **Estado del servidor:** TanStack Query, para gestionar los datos de la API.
- **Estado de formularios:** React Hook Form, para gestionar los campos y sus validaciones mediante Zod.

### Gestión de la caché

Configuré un `staleTime` de 60 segundos para evitar peticiones innecesarias. Después de cada mutación exitosa, invalido las consultas correspondientes para mantener actualizados los datos.

También separé los hooks de consulta (`useProductsQueries`) de los hooks de mutación (`useProductsMutations`).

### Persistencia del carrito

Utilicé el middleware `persist` de Zustand para almacenar el carrito en localStorage y conservarlo después de recargar la página.

Cuando un producto se edita o elimina desde la aplicación, también se actualiza su información en el carrito.

### Reutilización de componentes

Utilicé un mismo formulario para crear y editar productos, aprovechando `defaultValues` de React Hook Form durante la edición.

También reutilicé un componente de confirmación para las operaciones de creación, edición y eliminación.

### Procesamiento de imágenes

Debido al límite de tamaño de las peticiones de json-server, utilicé Canvas para redimensionar y comprimir las imágenes cargadas.

Las imágenes nuevas se convierten a formato WebP y se almacenan como Data URL en `db.json`, evitando depender de servicios externos de almacenamiento.

### Despliegue

Decidí desplegar únicamente el frontend en Vercel y mantener json-server como API local, respetando el entorno establecido para la prueba técnica.

## Créditos

El diseño inicial está basado en el reto [Product list with cart](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d) de Frontend Mentor.

Desarrollado por Paulo Quispe Horna.
