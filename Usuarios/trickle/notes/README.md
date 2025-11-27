# Sistema de Gestión de Usuarios

Sistema web de gestión con autenticación de usuarios, roles y dashboard interactivo.

## Características

- **Autenticación de Usuarios**: Sistema de login con validación
- **Roles de Usuario**: Superusuario, Administrador y Usuario
- **Dashboard Interactivo**: Métricas, gráficas y estadísticas
- **Gestión de Usuarios**: Vista de usuarios (solo para admin y superusuarios)
- **Diseño Moderno**: Efecto cristal, colores verdes y diseño responsivo

## Usuarios de Prueba

### Superusuarios
- super@admin.com / super123
- super2@admin.com / super123

### Administradores
- admin@company.com / admin123
- admin2@company.com / admin123

### Usuarios
- user@company.com / user123
- user2@company.com / user123

## Estructura del Proyecto

- `index.html` - Página de login
- `dashboard.html` - Panel principal con métricas
- `users.html` - Gestión de usuarios (solo admin/superuser)
- `components/` - Componentes React reutilizables
- `utils/` - Utilidades de autenticación

## Permisos por Rol

- **Superusuario**: Acceso completo a todas las funciones
- **Administrador**: Acceso al dashboard y gestión de usuarios
- **Usuario**: Solo acceso al dashboard

## Tecnologías

- React 18
- TailwindCSS
- Chart.js
- Lucide Icons