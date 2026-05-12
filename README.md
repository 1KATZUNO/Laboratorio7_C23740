# Inventario

Solución multiproyecto del curso **Lenguajes para Aplicaciones Comerciales** (UCR — Semana 6, Capa de Acceso a Datos con EF Core). Incluye API REST en ASP.NET Core 10 y un frontend React (Vite) que consume la API.

## Estructura

```
Inventario.slnx
├── Inventario.MODEL          Entidad Producto (Id, Nombre, Categoria, Precio, Stock)
├── Inventario.DA             AppDbContext (EF Core + SQL Server) y migración inicial con seed
├── Inventario.BL             GestorInventario (CRUD + búsquedas)
├── Inventario.SI             API REST (controlador api/Products) ← consumida por React
├── Inventario.Web            Web app MVC con vistas Razor (cliente alternativo)
├── Inventario.UI             Cliente WinForms (cliente alternativo)
├── Inventario.Tests          Pruebas xUnit
└── inventario.react          ⭐ Frontend React + Vite + Bootstrap (NUEVO)
```

## Requisitos

- **.NET 10 SDK**
- **SQL Server LocalDB** (`(localdb)\MSSQLLocalDB`) — incluido con Visual Studio.
- **Node.js 20+** y **npm 10+** (para `inventario.react`).
- Certificado HTTPS de desarrollo: `dotnet dev-certs https --trust` (solo si vas a usar la URL HTTPS de la API).

## 1. Levantar la API (`Inventario.SI`)

```bash
# Restaurar herramientas (incluye dotnet-ef) y paquetes
dotnet tool restore
dotnet restore Inventario.slnx

# (Opcional) Aplicar la migración manualmente.
# Program.cs ya hace db.Database.Migrate() al iniciar, así que solo es
# necesario si querés inspeccionar el SQL primero.
dotnet ef database update \
  --project Inventario.DA/Inventario.DA.csproj \
  --startup-project Inventario.SI/Inventario.SI.csproj

# Correr la API
dotnet run --project Inventario.SI/Inventario.SI.csproj
```

Por defecto la API queda escuchando en:
- `https://localhost:7243`
- `http://localhost:5211`

Endpoints expuestos en `/api/Products`:

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/Products` | Lista todos los productos |
| GET | `/api/Products/{id}` | Obtiene uno por Id |
| POST | `/api/Products` | Crea un producto (body JSON) |
| PUT | `/api/Products/{id}` | Actualiza producto existente |
| DELETE | `/api/Products/{id}` | Elimina producto |

**CORS** está habilitado con `AllowAnyOrigin/Method/Header` para permitir que el frontend React (en otro puerto) llame a la API durante desarrollo.

### Cadena de conexión

`Inventario.SI/appsettings.json` apunta por defecto a **SQL Server LocalDB**:

```json
"DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=Inventario;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
```

La migración crea la tabla `Productos` y siembra 8 productos de demostración.

## 2. Levantar el frontend React (`inventario.react`)

En otra terminal:

```bash
cd inventario.react
npm install
npm run dev
```

Vite abre `http://localhost:5173` automáticamente. La SPA consume `https://localhost:7243/api/Products` (configurable vía `inventario.react/.env` → `VITE_API_URL`).

### Vistas

- `/` — Lista de productos con buscador por nombre/categoría y acciones Editar/Eliminar.
- `/crear` — Formulario para agregar producto con validación cliente (mismo rango/longitudes que el modelo).
- `/editar/:id` — Carga el producto desde la API, permite modificar y guardar.

### Variables de entorno (`inventario.react/.env`)

```
VITE_API_URL=https://localhost:7243
# o, sin redirección HTTPS:
# VITE_API_URL=http://localhost:5211
```

## Flujo completo

```
React (5173) ──fetch──▶ Inventario.SI (7243/api/Products)
                              │
                              ▼
                       GestorInventario (BL)
                              │
                              ▼
                       AppDbContext (DA · EF Core)
                              │
                              ▼
                       SQL Server LocalDB (Inventario)
```

## Pruebas

```bash
dotnet test Inventario.slnx
```
