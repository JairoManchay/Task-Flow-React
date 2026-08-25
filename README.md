# TaskFlow

Aplicación web para gestión de tareas personales, construida con React, TypeScript y Vite.

## Tecnologías

- React + TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM
- Lucide React (iconos)
- LocalStorage (persistencia)

## Estructura

```
src/
  components/   # Componentes reutilizables (ui, tasks, layout, stats)
  pages/        # Páginas (Dashboard)
  hooks/        # Hooks de estado (useTasks)
  types/        # Tipos TypeScript del dominio
  services/     # Acceso a LocalStorage
  utils/        # Utilidades de filtrado, estadísticas y formato
  layouts/      # Layout principal (sidebar + topbar)
```

## Desarrollo

```bash
npm install
npm run dev
```
