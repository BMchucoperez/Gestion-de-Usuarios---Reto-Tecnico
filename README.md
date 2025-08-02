# Sistema de Gestión de Usuarios

Aplicación Angular 17+ con arquitectura de microfrontend para gestión de usuarios mediante CRUD completo.

## Características

- **Angular 20** + **Angular Material** para UI moderna
- **CRUD completo** de usuarios (Crear, Leer, Actualizar, Eliminar)
- **API real** con fallback automático a datos mock
- **Arquitectura microfrontend** modular y escalable
- **Lazy loading** para optimización de performance
- **Pruebas unitarias** incluidas

## Arquitectura

```
src/app/
├── home/                    # Pantalla principal
└── features/
    └── users/              # Microfrontend Users
        ├── users.ts        # Componente principal
        ├── user-dialog/    # Modal crear/editar
        ├── services/       # Lógica de negocio
        ├── models/         # Modelos de datos
        └── data/           # Datos mock
```

### Flujo de la Aplicación
1. **Pantalla Principal** → Botón "Gestionar Usuarios"
2. **Lista de Usuarios** → Tabla paginada con acciones CRUD
3. **API Externa** → https://reqres.in/api/users (con fallback a mock)

## Instalación y Ejecución

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Pasos
```bash
# 1. Clonar el repositorio
git clone <repository-url>
cd angular-crud-app

# 2. Instalar dependencias
npm install

# 3. Ejecutar la aplicación
npm start
# o
ng serve

# 4. Abrir en el navegador
http://localhost:4200
```

## Pruebas

```bash
# Ejecutar pruebas unitarias
npm test

# Ejecutar build de producción
npm run build
```

## Funcionalidades

### CRUD de Usuarios
- ✅ **Crear**: Modal con formulario validado
- ✅ **Leer**: Tabla paginada (6 usuarios por página)
- ✅ **Actualizar**: Edición inline con modal
- ✅ **Eliminar**: Confirmación antes de eliminar

## Tecnologías

- **Angular 20** - Framework principal
- **Angular Material** - Componentes UI
- **TypeScript** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **Jasmine/Karma** - Testing

## API

- **Endpoint**: `https://reqres.in/api/users`
- **Fallback**: Datos mock automáticos si la API falla
- **Paginación**: 6 usuarios por página

---

**Desarrollado como reto técnico - Arquitectura microfrontend con buenas prácticas de desarrollo**