# ERP AKIRA — Gestión de Usuarios

Prototipo funcional Front-End para el módulo de **Gestión de Usuarios del ERP AKIRA**, desarrollado como parte de la Actividad Sumativa de la **Maestría en Arquitectura de Software**.

El prototipo demuestra principios de arquitectura Front-End, separación de responsabilidades, gestión diferenciada del estado, validación de datos, accesibilidad, pruebas automatizadas y consideraciones mínimas de seguridad.

## 1. Objetivo

Construir un prototipo funcional para la gestión de usuarios del ERP AKIRA que permita:

- Consultar usuarios.
- Buscar usuarios.
- Filtrar usuarios por rol.
- Filtrar usuarios por estado.
- Crear usuarios.
- Editar usuarios.
- Activar y desactivar usuarios.
- Validar información antes de enviarla.
- Gestionar estados de carga, error y ausencia de información.
- Proporcionar una interfaz accesible y navegable mediante teclado.
- Mantener una separación clara entre interfaz, lógica de aplicación y acceso a datos.

La implementación utiliza **MSW (Mock Service Worker)** para simular la API y permitir que el Front-End consuma endpoints HTTP reales sin depender de un backend implementado para el prototipo.

## 2. Tecnologías utilizadas

| Tecnología | Responsabilidad |
|---|---|
| React | Construcción de la interfaz |
| TypeScript | Tipado estático |
| Vite | Desarrollo y construcción |
| TanStack Query | Gestión del Server State |
| Zustand | Gestión del estado local/transversal de UI |
| Zod | Validación de datos |
| MSW | Simulación de API HTTP |
| Vitest | Pruebas automatizadas |
| React Testing Library | Pruebas de componentes e interacción |
| CSS Modules / CSS | Estilos y encapsulamiento visual |
| ESLint | Análisis estático del código |

## 3. Arquitectura

El proyecto utiliza una arquitectura **modular por dominio**, con separación entre componentes visuales, estado, lógica de aplicación, servicios HTTP, modelos y validaciones.

### Flujo principal

```text
                    ┌──────────────────────┐
                    │        VIEW          │
                    │   React Components   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    ACTION LAYER      │
                    │  useUserActions()    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │       SERVICE        │
                    │    userService.ts    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │         MSW          │
                    │     Mock API HTTP    │
                    └──────────────────────┘
```

## 4. Separación del estado

Se establece una separación explícita entre **Server State** y **UI/Domain State**.

### TanStack Query — Server State

Administra:

- Consulta de usuarios.
- Consulta individual de usuarios.
- Caché.
- Estados de carga y error.
- Mutaciones.
- Invalidación de consultas.
- Refetch posterior a mutaciones exitosas.

Las respuestas provenientes de la API no se duplican innecesariamente en Zustand.

### Zustand — UI/Domain State

Mantiene información local/transversal relacionada con la interacción de la pantalla, por ejemplo:

- Término de búsqueda.
- Filtros.
- Estado de interacción de la interfaz.

Esta separación reduce inconsistencias entre el estado local y los datos provenientes del servidor.

## 5. Estructura del proyecto

```text
src/
├── app/
│   ├── config/              # Configuración de la aplicación
│   └── providers/           # Providers globales
│
├── assets/                  # Recursos estáticos
├── mocks/                   # Configuración y handlers de MSW
│
├── modules/
│   └── users/
│       ├── actions/         # Action Layer
│       ├── components/      # Componentes visuales del dominio
│       ├── hooks/           # Hooks reutilizables
│       ├── pages/           # Orquestación de pantallas
│       ├── schemas/         # Esquemas y validaciones Zod
│       ├── services/        # Frontera de comunicación HTTP
│       ├── store/           # Estado local mediante Zustand
│       ├── tests/           # Pruebas específicas del dominio
│       └── types/           # Tipos y DTOs
│
├── shared/                  # Elementos reutilizables
├── test/
│   └── setup.ts             # Configuración global de pruebas
│
├── App.tsx                  # Composición principal
├── App.css
├── index.css
└── main.tsx                 # Punto de entrada

fase4_reporte_final.md       # Informe de seguridad de la Fase 4
```

## 6. Dominio de Gestión de Usuarios

El dominio `users/` encapsula las responsabilidades específicas relacionadas con la administración de usuarios.

### Components

Incluye:

- Tabla de usuarios.
- Formulario de usuario.
- Modal.
- Búsqueda.
- Filtros.
- Estados visuales.
- Badges de estado.
- Controles de interacción.

### Actions

La Action Layer encapsula las intenciones de interacción:

```text
UserForm
    ↓
useUserActions()
    ↓
Zod validation
    ↓
TanStack Query Mutation
    ↓
userService
```

### Services

`userService.ts` constituye la frontera de comunicación HTTP.

Operaciones implementadas:

```text
GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
PATCH  /api/users/:id/status
```

### Schemas

Zod valida:

- Creación de usuarios.
- Actualización de usuarios.
- Cambio de estado.

Flujo conceptual:

```text
UI Input
   ↓
FormData
   ↓
Zod Schema
   ↓
Validación
   ↓
Action
   ↓
Service
```

## 7. Funcionalidades

### Consulta

- Carga inicial de usuarios.
- Búsqueda.
- Filtrado por rol.
- Filtrado por estado.

### Creación

Permite registrar:

- Nombre.
- Apellido.
- Correo electrónico.
- Rol.
- Estado.

### Actualización

Permite modificar la información disponible del usuario.

### Cambio de estado

```text
ACTIVO → INACTIVO
INACTIVO → ACTIVO
```

La operación se realiza mediante una mutación independiente.

## 8. UX y accesibilidad

Se consideran:

- Ley de Hick.
- Ley de Miller.
- Ley de Fitts.
- Consistencia y feedback visual.
- Estados explícitos de carga y error.
- Navegación mediante teclado.
- Focus trap en modales.
- Retorno del foco al elemento que abrió el modal.
- `aria-modal`.
- `aria-labelledby`.
- `aria-invalid`.
- Asociación entre controles y mensajes de validación.
- Elementos HTML semánticos.

El objetivo es aproximarse a criterios compatibles con **WCAG 2.1 AA** dentro del alcance del prototipo.

## 9. Estados de interfaz

```text
LOADING
   ↓
SUCCESS ────────→ EMPTY
   │
   └────────────→ ERROR
```

Para mutaciones:

```text
IDLE
 ↓
SUBMITTING
 ↓
SUCCESS / ERROR
```

## 10. MSW — Simulación de API

MSW simula la infraestructura HTTP:

```text
/api/users
/api/users/:id
/api/users/:id/status
```

El Front-End realiza peticiones mediante `fetch()` contra estos endpoints simulados.

Esto permite sustituir posteriormente MSW por una API real sin modificar directamente los componentes visuales.

## 11. Testing

Las pruebas utilizan:

- Vitest.
- React Testing Library.
- MSW.

Se validan escenarios de:

- Renderizado.
- Interacción.
- Búsqueda.
- Validación.
- Creación.
- Edición.
- Cambio de estado.
- Estados de interfaz.
- Accesibilidad básica.
- Manejo de errores.

Resultado validado:

```text
Test Files: 3 passed
Tests:      12 passed
```

## 12. Calidad del código

```bash
npm run test
npm run lint
npm run build
```

Estado validado:

```text
Tests  → PASS
Lint   → PASS
Build  → PASS
```

## 13. Seguridad — Fase 4

La Fase 4 incorpora una revisión mínima de seguridad apropiada para el alcance del prototipo.

Se verificaron principalmente:

- Validación de entradas mediante Zod.
- Manejo controlado de errores.
- Ausencia de credenciales o secretos en el código del módulo.
- Uso de datos ficticios en MSW.
- Separación entre responsabilidades del Front-End y backend.
- No exposición de mecanismos de autenticación/autorización como responsabilidad del cliente.

### Responsabilidad de autenticación y autorización

El Front-End no se considera una frontera de seguridad confiable.

La autenticación, autorización, gestión de identidad, emisión y validación de tokens y aplicación de permisos corresponden al backend y/o Identity Provider (IdP).

```text
                  FRONT-END
                     │
                     │ HTTP
                     ▼
              API / BACKEND
                     │
                     ▼
                    IdP
```

Las validaciones del navegador mejoran la experiencia y reducen errores de entrada, pero no sustituyen las validaciones de seguridad del servidor.

El detalle se encuentra en:

```text
fase4_reporte_final.md
```

## 14. Instalación

```bash
npm install
```

## 15. Ejecución

```bash
npm run dev
```

La aplicación estará disponible en la URL indicada por Vite, normalmente:

```text
http://localhost:5173
```

## 16. Pruebas

```bash
npm run test
```

Ejecución única:

```bash
npm run test -- --run
```

## 17. Lint

```bash
npm run lint
```

## 18. Build

```bash
npm run build
```

Los archivos generados se almacenan en:

```text
dist/
```

## 19. Validación completa

```bash
npm run test -- --run
npm run lint
npm run build
```

Los tres comandos deben finalizar correctamente.

## 20. Evolución futura

La estructura permite evolucionar hacia:

- Integración con una API real.
- Identity Provider.
- Autenticación mediante tokens.
- Autorización basada en roles y permisos.
- Protección de rutas.
- API Gateway.
- Manejo centralizado de errores.
- Observabilidad.
- Auditoría.
- Paginación del lado servidor.
- Optimistic Updates cuando corresponda.
- Políticas de seguridad adicionales.
- Microfrontends si las necesidades del producto lo requieren.

La arquitectura actual facilita estas evoluciones sin introducirlas prematuramente en el prototipo.

## 21. Estado del proyecto

| Fase | Descripción | Estado |
|---|---|---|
| Fase 1 | Definición y arquitectura inicial | Completada |
| Fase 2 | Infraestructura del dominio | Completada |
| Fase 3 | Prototipo funcional de Gestión de Usuarios | Completada |
| Fase 4 | Revisión mínima de seguridad | Completada |

### Estado actual

**ERP AKIRA — Gestión de Usuarios**

**Prototipo funcional terminado y validado.**

```text
✓ Funcionalidad
✓ Búsqueda
✓ Filtros
✓ Creación de usuarios
✓ Edición de usuarios
✓ Cambio de estado
✓ Validación de formularios
✓ Estados de UI
✓ Accesibilidad básica
✓ Pruebas automatizadas
✓ Lint
✓ Build
✓ Revisión mínima de seguridad
```

## 22. Conclusión

El prototipo implementa un módulo funcional de Gestión de Usuarios con una estructura modular y separación de responsabilidades entre presentación, estado, lógica de aplicación, validación y acceso a servicios.

La utilización conjunta de React, TypeScript, TanStack Query, Zustand, Zod y MSW permite demostrar una arquitectura Front-End orientada a mantenibilidad, testabilidad y evolución.

La solución incorpora criterios de accesibilidad y una revisión mínima de seguridad, manteniendo delimitadas las responsabilidades del cliente frente a las correspondientes al backend y al sistema de identidad.

El resultado constituye una base funcional para evolucionar hacia una arquitectura empresarial integrada con los servicios reales del ERP AKIRA.
