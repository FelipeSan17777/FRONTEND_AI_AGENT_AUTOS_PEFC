# Test Agent - Agente de IA con Gestión de Clientes y Vehículos

## 📋 Descripción General

Test Agent es una aplicación web interactiva construida con **React + TypeScript + Vite** que proporciona una interfaz de chat impulsada por un agente de inteligencia artificial. La aplicación permite gestionar información de clientes y vehículos, integrándose con APIs backend para sincronización de datos en tiempo real.

## 🎯 Características Principales

- **Chat con Agente IA**: Interfaz de conversación interactiva con un agente de IA
- **Gestión de Clientes**: Visualización, búsqueda y selección de clientes
- **Gestión de Vehículos**: Visualización, búsqueda y estado de vehículos
- **Historial Persistente**: El historial del chat se sincroniza con el servidor
- **Tema Claro/Oscuro**: Soporte para cambio de temas con persistencia en localStorage
- **Búsqueda Dinámica**: Búsqueda en tiempo real de clientes y vehículos con debounce
- **Sincronización Automática**: Actualización periódica de datos cada 30 segundos
- **Markdown Rendering**: Soporte para renderizar Markdown en los mensajes

## 🛠️ Stack Tecnológico

### Frontend
- **React** 19.2.0 - Librería de UI
- **TypeScript** ~5.9.3 - Lenguaje tipado
- **Vite** 7.2.4 - Bundler y dev server
- **React Markdown** 10.1.0 - Renderizado de Markdown
- **Remark GFM** 4.0.1 - Soporte para GitHub Flavored Markdown

### Herramientas de Desarrollo
- **ESLint** 9.39.1 - Linting de código
- **TSConfig** - Configuración de TypeScript

## 📁 Estructura del Proyecto

```
.
├── src/
│   ├── App.tsx                 # Componente principal de la aplicación
│   ├── App.css                 # Estilos de la aplicación
│   ├── main.tsx                # Punto de entrada
│   ├── index.css               # Estilos globales
│   └── assets/                 # Recursos estáticos
├── public/                      # Archivos públicos (incluye pefc.png)
├── vite.config.ts              # Configuración de Vite
├── tsconfig.json               # Configuración de TypeScript
├── eslint.config.js            # Configuración de ESLint
├── package.json                # Dependencias y scripts
└── README.md                   # Este archivo
```

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 16+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar o navegar al directorio del proyecto**
```bash
cd Test_Agent
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar las variables de entorno**
Asegúrate de que el backend esté ejecutándose en `http://localhost:8000` (ver sección de APIs)

## 📖 Comandos Disponibles

```bash
# Iniciar servidor de desarrollo con HMR
npm run dev

# Compilar para producción
npm run build

# Ejecutar linting
npm run lint

# Vista previa de la compilación
npm run preview
```

## 🔌 Integración con API Backend

La aplicación se conecta a un backend REST API en `http://localhost:8000`. Los endpoints utilizados son:

### Endpoints de Chat
- **POST** `/api/chat/` - Enviar mensaje al agente IA
- **POST** `/api/chat/reset/` - Reiniciar la conversación (resetear memoria del agente)
- **GET** `/api/chat/historial/` - Obtener historial de chat

### Webhooks para Sincronización
- **GET** `/webhooks/clientes/` - Obtener lista de clientes
- **GET** `/webhooks/autos/` - Obtener lista de vehículos

### Búsqueda
- **GET** `/api/buscar-clientes/?search={query}` - Buscar clientes
- **GET** `/api/buscar-autos/?search={query}` - Buscar vehículos

### CRUD Clientes y Vehículos
- **GET/POST** `/api/clientes/` - Gestionar clientes
- **GET/POST** `/api/autos/` - Gestionar vehículos

## 💻 Componentes Principales

### App.tsx
El componente principal que incluye:

#### Estado del Componente
- `messages` - Historial de mensajes del chat
- `clientes` / `autos` - Listas de entidades
- `clienteSeleccionado` / `autoSeleccionado` - Selecciones actuales
- `searchCliente` / `searchAuto` - Términos de búsqueda
- `theme` - Tema actual (dark/light)

#### Hooks Principales
- `useEffect` - Carga del historial, sincronización automática, manejo de tema
- `useCallback` - Funciones de búsqueda optimizadas
- `useRef` - Referencias para scroll automático y debouncing

#### Funcionalidades Clave

**Chat**
- Envío de mensajes con validación
- Historial persistente en servidor
- Renderizado de respuestas del agente con Markdown
- Estados de carga y manejo de errores

**Búsqueda Dinámica**
- Debounce de 400ms para optimizar llamadas API
- Búsqueda en tiempo real
- Filtrado local mientras se espera resultados

**Tema**
- Cambio entre modo oscuro y claro
- Persistencia en localStorage
- Aplicación mediante atributo `data-theme` en el DOM

## 🎨 Estilos y Temas

### Fichero de Estilos
- `App.css` - Estilos específicos del componente principal
- `index.css` - Estilos globales y variables CSS

### Temas
El proyecto soporta temas mediante variables CSS. El tema se detecta en:
```tsx
document.documentElement.setAttribute('data-theme', theme)
```

## 🔄 Sincronización de Datos

### Carga Inicial
- Historial de chat se carga desde el servidor
- Listas de clientes y vehículos se sincronzan al montar el componente

### Actualización Periódica
- Si no hay búsquedas activas, se actualizan los datos cada 30 segundos
- Se evita la actualización durante búsquedas para no interferir con la UX

### Búsqueda con Debounce
- Los cambios de búsqueda se debounce 400ms
- Se comunica al usuario el estado de filtrado
- Se detiene la actualización periódica durante búsquedas

## 📱 Tipos de Datos

### Cliente
```typescript
{
  id: number;
  Nombre: string;
  Apellido: string;
  Mail: string | null;
  Telefono: string | null;
  Rut: string;
  Metodo_Pago: string;
}
```

### Vehículo
```typescript
{
  id: number;
  Tipo: string;
  Marca: string;
  Modelo: string;
  Color: string;
  Precio: number;
  Ano: number;
  Estado: boolean;
}
```

### Mensaje
```typescript
{
  text: string;
  sender: "ai" | "user";
  loading?: boolean;
}
```

## 🔒 Seguridad

- Las credenciales se incluyen en las requests (`credentials: "include"`)
- Compatible con CORS para comunicación cross-origin
- TypeScript proporciona seguridad de tipos en toda la aplicación

## 🚀 Despliegue

### Construcción para Producción
```bash
npm run build
```

Genera una carpeta `dist/` lista para desplegar.

### Configuración Recomendada para Producción
1. Cambiar `BASE_URL` a la URL del backend en producción
2. Configurar CORS apropiadamente en el backend
3. Implementar autenticación más robusta si es necesario

## 🐛 Solución de Problemas

### El chat no conecta
- Verifica que el backend esté ejecutándose en `http://localhost:8000`
- Revisa la consola del navegador para mensajes de error
- Asegúrate de que CORS está habilitado en el backend

### Los datos no se actualizan
- Revisa la pestaña Network en DevTools
- Verifica que los endpoints del backend sean correctos
- Comprueba que el formato de respuesta es consistente

### Problemas de tema
- Borra el localStorage: `localStorage.removeItem('theme')`
- Recarga la página

## 📝 Configuración Adicional

### ESLint
Para expandir las reglas de ESLint, modifica `eslint.config.js`:

```js
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
  },
])
```

## 📚 Recursos Útiles

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)
- [React Markdown](https://github.com/remarkjs/react-markdown)

## 👨‍💼 Autor

Desarrollado como parte del proyecto de Test Agent de inteligencia artificial.

## 📄 Licencia

Este proyecto es privado. Para más información contacta con el equipo de desarrollo.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
