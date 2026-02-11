# Arquitectura - Test Agent

## 📐 Diagrama General

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                      App.tsx                                │ │
│  │                                                              │ │
│  │  ┌────────────────┐  ┌──────────────┐  ┌──────────────┐  │ │
│  │  │  Chat Panel    │  │ Clients Side │  │  Autos Side  │  │ │
│  │  │                │  │   Panel      │  │    Panel     │  │ │
│  │  └────────────────┘  └──────────────┘  └──────────────┘  │ │
│  │                                                              │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    State Management                          │ │
│  │  messages, clientes, autos, theme, search...              │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  Hooks & Utilities                           │ │
│  │  useEffect, useCallback, useRef, setTimeout, fetch        │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                            ↕ (HTTP)
┌─────────────────────────────────────────────────────────────────┐
│                   Backend APIs (FastAPI)                        │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐ │
│  │  Chat API        │  │  Search API      │  │  CRUD API    │ │
│  │  /api/chat/*     │  │  /api/buscar-*   │  │  /api/*      │ │
│  └──────────────────┘  └──────────────────┘  └──────────────┘ │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Webhooks                                                │  │
│  │  /webhooks/clientes/ , /webhooks/autos/                 │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────────┐
│            Base de Datos & Agente IA                            │
│                                                                   │
│  ┌──────────────────────┐  ┌──────────────────────────────┐    │
│  │   Base de Datos      │  │  Agente IA                   │    │
│  │   (Clientes, Autos)  │  │  (LLM con Memoria)          │    │
│  └──────────────────────┘  └──────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

## 🏗️ Estructura de Componentes

### App.tsx - Componente Principal

El componente `App` es un **componente monolítico** que gestiona:

#### 1. **Estado Global (State)**

```typescript
// Mensajes del chat
const [messages, setMessages] = useState<Message[]>([]);

// Datos de entidades
const [clientes, setClientes] = useState<Cliente[]>([]);
const [autos, setAutos] = useState<Auto[]>([]);

// Selecciones
const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
const [autoSeleccionado, setAutoSeleccionado] = useState<Auto | null>(null);

// Búsqueda
const [searchCliente, setSearchCliente] = useState("");
const [searchAuto, setSearchAuto] = useState("");

// UI
const [theme, setTheme] = useState<'dark' | 'light'>('dark');
const [isLoading, setIsLoading] = useState(false);
```

#### 2. **Efectos (useEffect)**

| Effect | Propósito | Dependencias |
|--------|-----------|--------------|
| Load Chat History | Cargar historial del chat al montar | `[]` |
| Set Favicon | Establecer favicon de la app | `[]` |
| Load Theme | Cargar tema guardado | `[]` |
| Auto Fetch Entities | Sincronizar datos periódicamente | `[searchCliente, searchAuto]` |
| Auto Scroll | Scroll automático en nuevos mensajes | `[messages]` |

#### 3. **Funciones Callbacks (useCallback)**

```typescript
fetchClientes()     // Obtener clientes, con búsqueda opcional
fetchAutos()        // Obtener vehículos, con búsqueda opcional
sendMessage()       // Enviar mensaje al agente
resetChat()         // Reiniciar conversación
toggleTheme()       // Cambiar tema
```

#### 4. **Control de Debounce**

Se usan `useRef` para manejar timeouts de debounce:

```typescript
filterTimeoutCliente // Debounce para búsqueda de clientes
filterTimeoutAuto    // Debounce para búsqueda de vehículos
```

## 🔄 Flujos de Datos

### 1. Flujo de Chat

```
User Input
    ↓
handleSendMessage()
    ↓
[Add user message to state]
    ↓
POST /api/chat/
    ↓
[Add AI response to state]
    ↓
[Save to localStorage]
    ↓
Render Messages
```

### 2. Flujo de Búsqueda

```
User types in search box
    ↓
handleSearchClienteChange() / handleSearchAutoChange()
    ↓
[Update temp search state]
    ↓
clearTimeout() [clear previous timeout]
    ↓
setTimeout(400ms)
    ↓
setSearchCliente() / setSearchAuto()
    ↓
useEffect triggered
    ↓
fetchClientes() / fetchAutos()
    ↓
GET /api/buscar-*/?search=query
    ↓
[Update state with results]
    ↓
Filter UI rendered
```

### 3. Flujo de Sincronización

```
Component Mount
    ↓
fetchClientes() & fetchAutos()
    ↓
setInterval(30000)
    ↓
Every 30s: Re-fetch clientes & autos
    ↓
[Only if no active searches]
    ↓
Clean up on unmount
```

## 🔌 Integración con APIs

### Headers y Autenticación

```typescript
fetch(url, {
  method: "GET" | "POST",
  credentials: "include",    // Cookies incluidas
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({...})
})
```

### Manejo de Respuestas

```typescript
// Clientes
response.clientes[] || response.data[] || response[] (Array)

// Autos  
response.autos[] || response.results[] || response.data[] || response[] (Array)

// Chat Historial
response.historial[] (Array de mensajes)
```

## 🎨 Sistema de Temas

### Implementación

1. **State**: `theme: 'dark' | 'light'`
2. **Persistencia**: `localStorage.setItem('theme', theme)`
3. **Aplicación**: `document.documentElement.setAttribute('data-theme', theme)`
4. **CSS Variables**: Definidas en `index.css`

```css
:root[data-theme="dark"] {
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
  /* ... más variables */
}

:root[data-theme="light"] {
  --bg-color: #ffffff;
  --text-color: #000000;
  /* ... más variables */
}
```

## 📊 Gestión de Estado

### Patrones Utilizados

1. **Single Responsibility**: Cada pieza de estado tiene un propósito específico
2. **Derived State**: `tempSearchCliente` y `tempSearchAuto` se derivan de las búsquedas
3. **Loading States**: `isLoading`, `isResetting`, `isFilteringClientes`, etc.
4. **Selection Management**: Un item seleccionado de cada tipo

## ⚡ Optimizaciones

### 1. Debouncing de Búsqueda
- **Problema**: Llamadas API excesivas en cada keystroke
- **Solución**: Debounce de 400ms
- **Beneficio**: Reduce carga de servidor y latencia de red

### 2. Actualización Periódica Condicional
- **Problema**: Actualización continua usando ancho de banda
- **Solución**: Solo actualizar cada 30s si no hay búsquedas activas
- **Beneficio**: Ahorra recursos mientras se busca

### 3. useCallback para Funciones
- **Problema**: Funciones redefinidas en cada render
- **Solución**: `useCallback` CON dependencias correctas
- **Beneficio**: Mejora rendimiento de re-renders

### 4. useRef para el Scroll
- **Problema**: DOM directo en React
- **Solución**: `useRef` para acceder al elemento de scroll
- **Beneficio**: Scroll suave sin re-render innecesarios

## 🔐 Consideraciones de Seguridad

1. **CORS**: Requiere `credentials: "include"` para cookies
2. **HTTPS**: Recomendado en producción
3. **Sanitización**: React escapa HTML automáticamente
4. **TypeScript**: Seguridad de tipos previene errores

## 📈 Escalabilidad

### Mejoras Futuras Recomendadas

1. **Separar en Múltiples Componentes**
   - `ChatPanel.tsx`
   - `ClientePanel.tsx`
   - `AutosPanel.tsx`

2. **Context API o State Management**
   - Redux, Zustand, o Context para estado global
   - Menos prop drilling

3. **Custom Hooks**
   - `useChat()` para lógica de chat
   - `useSearch()` para búsqueda con debounce
   - `useTheme()` para manejo de temas

4. **Service Layer**
   - `chatService.ts`
   - `clienteService.ts`
   - `autoService.ts`
   - Centralizar llamadas API

5. **Testing**
   - Unit tests con Vitest
   - Component tests con React Testing Library

## 🚀 Ciclo de Vida de la Aplicación

```
1. Lanzamiento
   └─ Cargar tema guardado
   └─ Cargar historial de chat
   └─ Iniciar sincronización periódica

2. Montado
   └─ Renderizar interfaz
   └─ Listener de búsqueda activo
   └─ Chat funcional

3. Interacción del Usuario
   └─ Búsquedas: debounce + fetch
   └─ Mensajes: envío + historial
   └─ Cambio de tema: persistencia

4. Desmontaje
   └─ Limpiar intervalos
   └─ Limpiar timeouts
   └─ Salvar estado si es necesario
```

## 📝 Notas Técnicas

- **React 19**: Usa la última versión con mejoras de rendimiento
- **Strict Mode**: Detecta bugs en desarrollo
- **TypeScript**: Seguridad de tipos completa
- **Vite**: Hot Module Replacement para desarrollo rápido
- **Markdown**: Soporta GFM para respuestas del agente
