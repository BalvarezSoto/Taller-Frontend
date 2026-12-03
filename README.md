# Taller de Desarrollo Frontend & Backend for Frontend (BFF) — Cliente Web (`React 19 + MUI`)

Aplicación de una sola página (**SPA**) construida con **React 19**, **Vite**, **Material UI (MUI)** y el sistema de grillas/utilidades de **Bootstrap**, conectada exclusivamente a un microservicio intermedio **Backend for Frontend (BFF)** en **NestJS** para consultar el catálogo de **Feriados Nacionales de Chile**.

---

## Integrantes del Grupo

| Nombre Completo | Rol USM | Correo Institucional |
| :--- | :--- | :--- |
| **Bastián Antonio Álvarez Soto** | `[REEMPLAZAR_ROL_USM]` | `[REEMPLAZAR_CORREO]@usm.cl` |
| **Eduardo Alfonso Guerra Lobo** | `[REEMPLAZAR_ROL_USM]` | `[REEMPLAZAR_CORREO]@usm.cl` |

> **Nota antes de entregar:** Recuerda reemplazar los placeholders de Rol USM y Correo tanto en este `README.md` como en `src/containers/HomeContainer.jsx`.

---

## Repositorios del Proyecto

- **Repositorio Frontend (`React 19 + MUI`)**: [https://github.com/BalvarezSoto/Taller-Frontend](https://github.com/BalvarezSoto/Taller-Frontend)
- **Repositorio BFF (`NestJS + Axios`)**: [https://github.com/BalvarezSoto/Taller-Frontend-BFF](https://github.com/BalvarezSoto/Taller-Frontend-BFF)

---

## Arquitectura del Proyecto Frontend

```text
Taller-Frontend/
├── src/
│   ├── components/                       # Componentes Presentacionales (Dumb / UI pura)
│   │   ├── NavigationBar.jsx             # AppBar MUI con navegación entre rutas
│   │   ├── HomeView.jsx                  # Vista presentacional de bienvenida y arquitectura
│   │   ├── TeamMemberCard.jsx            # Card + Avatar + Chip de cada integrante
│   │   ├── ImplementationView.jsx        # Layout presentacional de /implementacion
│   │   ├── SummaryStatsBar.jsx           # Tarjetas KPI con Badge y Chip en grilla Bootstrap
│   │   ├── DataCard.jsx                  # Card cronológica MUI con Badge, Chip y Rating
│   │   ├── DataTable.jsx                 # Tabla MUI ordenable y paginada con leyes asociadas
│   │   ├── DetailDialog.jsx              # Dialog modal con ficha legal extendida
│   │   └── LoadingState.jsx              # CircularProgress + Skeletons de carga
│   ├── containers/                       # Componentes Contenedores (Smart / Lógica y estado)
│   │   ├── HomeContainer.jsx             # Orquestación de ruta /
│   │   └── ImplementationContainer.jsx   # Orquestación de filtros, orden, diálogo y refresco
│   ├── context/
│   │   └── DataContext.jsx               # Patrón Provider (createContext + useContext)
│   ├── services/
│   │   └── bffClient.js                  # Cliente Axios exclusivo hacia el BFF
│   ├── App.jsx                           # Enrutador React Router (/ e /implementacion)
│   └── main.jsx                          # Punto de entrada, Roboto, MUI Theme y Bootstrap Grid
```

### Patrones y Componentes Implementados
- **Container / Presentational**: Separación estricta entre lógica/estado (`containers/`) y renderizado visual puro (`components/`).
- **Patrón Provider (`Context API`)**: Estado global centralizado en `DataContext.jsx` para almacenar, distribuir y refrescar los datos provenientes del BFF.
- **Material UI + Bootstrap Grid (`container`, `row`, `col-*`)**:
  1. **Tablas de Datos**: `TableContainer`, `Table`, `TableHead`, `TableRow`, `TableCell`, `TableBody`, `TableSortLabel`, `TablePagination`.
  2. **Tarjetas de Contenido**: `Card`, `CardHeader`, `CardContent`, `CardActions` en cuadrícula responsiva.
  3. **Indicadores y Metadatos**: `Chip` (rojo para Irrenunciables), `Badge` (contador de días restantes) y `Rating` (escala de impacto).
  4. **Diálogos de Detalle**: `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions` con la ficha legal de cada feriado.
  5. **Feedback y Estados**: `CircularProgress`, `Skeleton`, `Alert` y `Snackbar`.

---

## Instrucciones de Ejecución Completa (Ambos Proyectos)

### Requisitos Previos
- **Node.js** `>= 20.x` y **npm** `>= 10.x`.

### Paso 1: Ejecutar el Servicio BFF (`Taller-Frontend-BFF`)

```bash
cd Taller-Frontend-BFF
npm install
npm run start:dev
```

El servicio BFF expondrá el endpoint REST adaptado en `http://localhost:3000/api/holidays`.

### Paso 2: Ejecutar el Cliente Frontend (`Taller-Frontend`)

En una segunda terminal:

```bash
cd Taller-Frontend
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador para explorar las rutas `/` (**Inicio**) e `/implementacion` (**Implementación**).
