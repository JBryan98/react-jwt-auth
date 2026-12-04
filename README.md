<div align="center">

# React JWT Auth

**Panel de gestión con autenticación JWT y control de acceso basado en roles**

Aplicación web construida con React, TypeScript, Vite y Material UI para iniciar sesión y administrar usuarios desde una interfaz protegida. Es una aplicación sencilla la cual sirve como demostración de como implementar las tecnologías especificadas en el stack.

</div>

## Características

- Inicio de sesión contra una API REST y persistencia local de la sesión.
- Refresh token como HttpOnly y Access Token guardado en local storage.
- Uso de interceptores con axios para gestionar solicitudes y respuestas http.
- Componente Breadcrumb el cual soporta rutas estáticas y dinámicas gracias al modo Data de React Router Dom
- Rutas protegidas para usuarios autenticados.
- Control de acceso por roles (`ROLE_ADMIN` y `ROLE_USER`).
- Panel de inicio con el perfil del usuario actual.
- Administración de usuarios para administradores:
  - Datatable que soporta paginación, número de filas, búsqueda de texto, filtros y sorting (todo esto mediante URLSearchParams)
  - Búsqueda y filtros por rol y estado.
  - Creación y edición.
  - Cambio de contraseña.
  - Habilitar y deshabilitar cuentas de usuario.
  - Vista de detalles.
- Validación de formularios con React Hook Form y Zod.
- Datos remotos gestionados con TanStack Query.
- Tablas, diálogos, navegación responsive y notificaciones con Material UI.
- Manejo de respuestas `401`, `403`, errores de red y errores de API utilizando el formato `RFC 9457`.

## Stack

| Área                      | Tecnología                     |
| ------------------------- | ------------------------------ |
| UI                        | React 19, Material UI, Emotion |
| Lenguaje                  | TypeScript                     |
| Build                     | Vite 8                         |
| Routing                   | React Router                   |
| Estado de sesión          | Zustand                        |
| Estado de URLSearchParams | Nuqs                           |
| Datatable                 | Tanstack Table                 |
| Datos remotos             | TanStack Query                 |
| Formularios               | React Hook Form, Zod           |
| Cliente HTTP              | Axios                          |
| Gestión de paquetes       | pnpm                           |

## Requisitos previos

- Node.js 20 o superior
- pnpm 10 o superior
- Este proyecto se integra con https://github.com/JBryan98/auth-service

## Puesta en marcha

1. Instala las dependencias:

   ```bash
   pnpm install
   ```

2. Crea un archivo `.env.local` en la raíz del proyecto:

   ```env
   VITE_BACKEND_API_URL=http://localhost:8080/api
   ```

   Sustituye la URL por la dirección base de tu backend. Las variables expuestas al cliente deben comenzar con `VITE_`.

3. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

4. Abre la URL que muestra Vite, normalmente `http://localhost:5173`.

5. Iniciar sesión como administrador:
   ```bash
    {
      "username": bcorrales,
      "password": Clave@123
    }
   ```

> [!IMPORTANTE]
> El frontend no incluye un backend ni credenciales de prueba. Necesitas una API disponible y un usuario válido para completar el inicio de sesión.

## Scripts disponibles

```bash
pnpm dev       # Inicia Vite en modo desarrollo
pnpm build     # Ejecuta el type-check y genera la aplicación en dist/
pnpm lint      # Ejecuta ESLint
pnpm preview   # Sirve localmente la build de producción
```

Para validar una build local:

```bash
pnpm build
pnpm preview
```

## Integración con el backend

La URL definida en `VITE_BACKEND_API_URL` se utiliza como `baseURL` de Axios. Las solicitudes autenticadas incluyen el token almacenado en la sesión mediante el encabezado:

```http
Authorization: Bearer <token>
```

El frontend utiliza los siguientes endpoints:

| Método  | Ruta                         | Uso                                      |
| ------- | ---------------------------- | ---------------------------------------- |
| `POST`  | `/auth/login`                | Autenticar un usuario                    |
| `GET`   | `/users`                     | Listar usuarios con paginación y filtros |
| `GET`   | `/users/:id`                 | Obtener un usuario                       |
| `POST`  | `/users`                     | Crear un usuario                         |
| `PUT`   | `/users/:id`                 | Actualizar un usuario                    |
| `PATCH` | `/users/:id/change-password` | Cambiar mi contraseña de usuario         |
| `PATCH` | `/users/:id/reset-password`  | Reestablecer la contraseña de un usuario |
| `PATCH` | `/users/:id/enable`          | Habilitar un usuario                     |
| `PATCH` | `/users/:id/disable`         | Deshabilitar un usuario                  |
| `GET`   | `/roles`                     | Obtener roles para formularios y filtros |

La respuesta de login debe tener esta forma:

```json
{
  "token": {
    "accessToken": "jwt-token",
    "tokenType": "Bearer"
  },
  "profile": {
    "id": 1,
    "email": "usuario@example.com",
    "firstName": "Nombre",
    "lastName": "Apellido",
    "roles": ["ROLE_USER"]
  }
}
```

Las respuestas de usuarios y roles deben proporcionar una colección paginada con `content` y metadatos de página (`page.totalElements` y `page.totalPages`).

## Autorización

- `ROLE_USER` puede acceder a **Inicio**.
- `ROLE_ADMIN` puede acceder a **Inicio** y **Usuarios**.
- Las rutas protegidas redirigen al login cuando no existe una sesión válida.
- Un usuario autenticado sin el rol requerido recibe una respuesta visual `403`.

Los permisos de navegación y de rutas se mantienen alineados mediante la configuración de [sidebarItems.ts](./src/layout/navigation/sidebarItems.ts) y [userRoutes.ts](./src/features/users/routes/userRoutes.ts).

## Estructura del proyecto

```text
src/
├── app/          # Providers y configuración del router
├── features/
│   ├── auth/     # Login, sesión y perfil
│   ├── home/     # Página de inicio
│   ├── roles/    # Consulta de roles
│   └── users/    # CRUD, filtros, formularios y rutas de usuarios
├── layout/       # Layout principal, navegación y menú de usuario
├── lib/          # Axios, tema, notificaciones y configuración de queries
└── shared/       # Componentes, tablas, formularios, errores y tipos comunes
```

La aplicación está organizada por funcionalidades: cada feature contiene sus páginas, componentes, hooks, servicios, esquemas y tipos relacionados. Los elementos reutilizables viven en `shared`.

## Flujo de sesión

1. `LoginForm` valida las credenciales antes de enviarlas.
2. `AuthService` llama a `/auth/login`.
3. `useAuthStore` guarda el token y el perfil en `localStorage`.
4. Axios añade el token a las solicitudes posteriores.
5. `ProtectedRoute` y `RoleGuard` controlan el acceso a la aplicación.
6. El menú y las rutas disponibles se filtran según los roles del perfil.

## Build y despliegue

La build de producción se genera en `dist/`:

```bash
pnpm build
```

Sirve el contenido generado desde un servidor web estático. Como la aplicación usa routing del lado del cliente, configura el servidor para devolver `index.html` como fallback para rutas como `/login`, `/home` y `/users`.

Configura `VITE_BACKEND_API_URL` en el entorno de build correspondiente; las variables de Vite quedan incorporadas en los assets del frontend.
