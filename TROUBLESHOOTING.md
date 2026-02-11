# Troubleshooting - Resolución de Problemas

## 🔍 Guía de Solución de Problemas

---

## ⚡ Problemas Generales de Instalación

### Problema: "npm: command not found"

**Causa**: Node.js no está instalado.

**Soluciones**:

1. **Windows**:
   - Descarga desde [nodejs.org](https://nodejs.org)
   - Ejecuta el instalador
   - Reinicia la terminal
   - Verifica: `node --version`

2. **macOS**:
   ```bash
   brew install node
   ```

3. **Linux**:
   ```bash
   sudo apt update
   sudo apt install nodejs npm
   ```

**Verificar instalación**:
```bash
node --version  # Debe ser v16 o superior
npm --version   # Debe ser v7 o superior
```

---

### Problema: "npm ERR! code ERESOLVE"

**Causa**: Conflicto de versiones de dependencias.

**Soluciones**:

```bash
# Opción 1: Limpiar cache y reinstalar
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install

# Opción 2: Usar npm legacy peer deps
npm install --legacy-peer-deps

# Opción 3: Usar yarn en lugar de npm
npm install -g yarn
yarn install
```

---

### Problema: "npm ERR! 404 Not Found - npm ERR! 404"

**Causa**: Paquete no existe o typo en el nombre.

**Soluciones**:

```bash
# Verificar que package.json está correcto
cat package.json

# Actualizar npm
npm install -g npm@latest

# Reinstalar
npm install
```

---

## 🖥️ Problemas del Servidor de Desarrollo

### Problema: "Port 5173 is already in use"

**Causa**: Otro proceso está usando el puerto 5173.

**Soluciones**:

**Windows**:
```powershell
# Encontrar proceso en puerto 5173
netstat -ano | findstr :5173

# Resultado: TCP    127.0.0.1:5173   0.0.0.0:0   LISTENING   1234

# Matar el proceso (reemplaza 1234 con tu PID)
taskkill /PID 1234 /F
```

**macOS/Linux**:
```bash
# Encontrar proceso
lsof -i :5173

# Matar el proceso
kill -9 <PID>
```

**Usar otro puerto**:
```bash
npm run dev -- --port 3000
# Accede a http://localhost:3000
```

---

### Problema: "Cannot find module 'react'"

**Causa**: Dependencias no instaladas o carpeta node_modules corrupta.

**Soluciones**:

```bash
# Opción 1: Limpiar e reinstalar
rm -rf node_modules
rm package-lock.json
npm install

# Opción 2: Verificar package.json
# Asegúrate de que react esté listado en dependencies

# Opción 3: Instalar react específicamente
npm install react react-dom
```

---

### Problema: "HMR Failed: error when updating module"

**Causa**: Error en el código TypeScript/JSX.

**Soluciones**:

1. **Revisa la consola del navegador** (F12) para ver el error específico
2. **Verifica que no hay errores de sintaxis**
3. **Revisa el archivo modificado recientemente**
4. **Reinicia el servidor**:
   ```bash
   # En la terminal, presiona: Ctrl+C
   # Luego inicia nuevamente
   npm run dev
   ```

---

### Problema: "VITE error on instantiation of plugin"

**Causa**: error en vite.config.ts

**Soluciones**:

```bash
# Verifica que vite.config.ts está correcto
cat vite.config.ts

# Debería verse así:
# import { defineConfig } from 'vite'
# import react from '@vitejs/plugin-react'
# 
# export default defineConfig({
#   plugins: [react()],
# })

# Reinstala dependencias de vite
npm install vite @vitejs/plugin-react --save-dev
```

---

## 🔗 Problemas de Conexión Backend

### Problema: "Failed to fetch http://localhost:8000/api/chat/"

**Causa**: Backend no está ejecutándose o no está en puerto 8000.

**Soluciones**:

1. **Verifica que el backend esté ejecutándose**:
   ```bash
   # En otra terminal
   curl http://localhost:8000/webhooks/clientes/
   
   # Debería retornar un JSON con clientes
   ```

2. **Si no responde, inicia el backend**:
   ```bash
   # FastAPI ejemplo
   python -m uvicorn main:app --reload --port 8000
   ```

3. **Verifica el puerto correcto**:
   ```bash
   netstat -ano | findstr :8000  # Windows
   lsof -i :8000                 # macOS/Linux
   ```

4. **Cambia el puerto BASE_URL si es necesario**:
   ```typescript
   // src/App.tsx
   const BASE_URL = "http://localhost:8001"; // Cambiar puerto
   ```

---

### Problema: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Causa**: Backend no tiene CORS habilitado.

**Soluciones**:

**FastAPI**:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Express/Node.js**:
```javascript
const cors = require('cors');

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
```

**Django**:
```python
INSTALLED_APPS = [
    'corsheaders',
    # ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
]

CORS_ALLOW_CREDENTIALS = True
```

---

### Problema: "Failed to fetch clientes/autos"

**Causa**: Endpoint retorna error o formato incorrecto.

**Soluciones**:

1. **Verifica la respuesta en DevTools**:
   - Abre DevTools (F12)
   - Ve a tab "Network"
   - Haz refresh (F5)
   - Busca la request `/webhooks/clientes/`
   - Revisa la respuesta (tab "Response")

2. **Verifica el formato**:
   ```json
   // CORRECTO - Array de objetos
   [
     {
       "id": 1,
       "Nombre": "Juan",
       "Apellido": "Pérez"
     }
   ]
   
   // TAMBIÉN CORRECTO - Objeto con array
   {
     "clientes": [
       { "id": 1, "Nombre": "Juan" }
     ]
   }
   ```

3. **Si el endpoint falla**:
   ```bash
   # Testea directamente
   curl -v http://localhost:8000/webhooks/clientes/
   ```

---

## 💻 Problemas de TypeScript/Linting

### Problema: "Type 'string' is not assignable to type 'number'"

**Causa**: Error de tipos TypeScript.

**Soluciones**:

```typescript
// ❌ Incorrecto
const id: number = "123";

// ✅ Correcto
const id: number = parseInt("123");
// o
const id: string = "123";
```

**Verificar todas las errores**:
```bash
npx tsc --noEmit
```

---

### Problema: "Expected 2 arguments, but got 1"

**Causa**: Función llamada con parámetros incorrectos.

**Soluciones**:

Revisa la firma de la función y asegúrate de pasar todos los argumentos necesarios.

```typescript
// Definición
function buscar(query: string, filtro: string): void { }

// ❌ Incorrecto - falta filtro
buscar("Juan");

// ✅ Correcto
buscar("Juan", "nombre");
```

---

### Problema: "eslint: Parsing error: Cannot find module"

**Causa**: ESLint no puede encontrar tsconfig.json

**Soluciones**:

```bash
# Instalar ESLint
npm install --save-dev eslint typescript-eslint

# Verificar tsconfig.json existe
ls tsconfig.json

# Limpiar cache de eslint
npm run lint -- --no-cache
```

---

## 🎨 Problemas de UI/Styling

### Problema: "Estilos no se aplican"

**Causa**: Archivos CSS no se cargan.

**Soluciones**:

1. **Verifica que CSS está importado**:
   ```typescript
   // src/main.tsx
   import './index.css'
   
   // src/App.tsx
   import './App.css'
   ```

2. **Verifica que los archivos existen**:
   ```bash
   ls -la src/*.css
   ```

3. **Revisa DevTools**:
   - Abre DevTools (F12)
   - Tab "Sources"
   - Busca el archivo CSS
   - Verifica que se carga

---

### Problema: "Tema no cambia"

**Causa**: localStorage no funciona o CSS variables no definidas.

**Soluciones**:

```javascript
// En consola del navegador
localStorage.getItem('theme')      // Ver tema guardado
localStorage.setItem('theme', 'light')  // Forzar tema
localStorage.clear()               // Limpiar todo
// Recargar página
location.reload()
```

**Verificar CSS variables**:
```bash
# En DevTools, Elements tab
# Busca <html data-theme="dark">
# Revisa las variables CSS en :root
```

---

### Problema: "Scroll no funciona"

**Causa**: Referencia a elemento no encontrado.

**Soluciones**:

```typescript
// Verifica que el ref está siendo usado
const messagesEndRef = useRef<HTMLDivElement>(null);

// En JSX
<div ref={messagesEndRef}></div>

// En useEffect
useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);
```

---

## 🐛 Problemas de Funcionalidad

### Problema: "Chat no envía mensajes"

**Causa**: Error en la función sendMessage o conexión con API.

**Soluciones**:

1. **Verifica la consola** (F12):
   - Busca errores de JavaScript
   - Verifica request HTTP en Network tab

2. **Revisa el backend**:
   ```bash
   curl -X POST http://localhost:8000/api/chat/ \
     -H "Content-Type: application/json" \
     -d '{"message": "Hola"}'
   ```

3. **Verifica el estado**:
   ```typescript
   // Añade logs en App.tsx
   console.log("Enviando mensaje:", newInputValue);
   console.log("isLoading:", isLoading);
   console.log("Mensajes:", messages);
   ```

---

### Problema: "Búsqueda no funciona"

**Causa**: Endpoint de búsqueda no existe o debounce no funciona.

**Soluciones**:

1. **Verifica el endpoint**:
   ```bash
   curl "http://localhost:8000/api/buscar-clientes/?search=Juan"
   ```

2. **Revisa el debounce**:
   - Espera 400ms después de escribir
   - Verifica en Network tab que la request se envía

3. **Limpia localStorage**:
   ```javascript
   localStorage.clear()
   ```

---

### Problema: "Memoria del agente no se resetea"

**Causa**: Endpoint reset no funciona.

**Soluciones**:

1. **Verifica el endpoint**:
   ```bash
   curl -X POST http://localhost:8000/api/chat/reset/
   ```

2. **Verifica el confirmación**:
   ```typescript
   // Debería haber un window.confirm()
   if (!window.confirm("¿Estás seguro?")) return;
   ```

---

## 🔄 Problemas de Build/Producción

### Problema: "Build fallido - Error in plugin 'vite:build-html'"

**Causa**: Problema con index.html

**Soluciones**:

```bash
# Verifica que index.html existe
ls -la index.html

# Verifica que contiene <div id="root"></div>
cat index.html | grep root
```

---

### Problema: "dist/ vacío después de 'npm run build'"

**Causa**: Error silencioso en build.

**Soluciones**:

```bash
# Ejecutar con output verbose
npm run build -- --debug

# Verificar errores de TypeScript
npx tsc --noEmit

# Limpiar y reintentar
rm -rf dist
npm run build
```

---

### Problema: "Archivos producción 404 al desplegar"

**Causa**: Ruta base incorrecta.

**Soluciones**:

Si despliegas en una subcarpeta (ej: `/myapp/`):

```typescript
// vite.config.ts
export default defineConfig({
  base: '/myapp/',
  plugins: [react()],
})
```

Luego rebuild:
```bash
npm run build
```

---

## 🆘 Problemas Avanzados

### Problema: "Memory leak o Performance issues"

**Causa**: Efectos sin cleanup o demasiadas renders.

**Soluciones**:

```typescript
// ✅ Correcto - cleanup de interval
useEffect(() => {
  let interval = setInterval(() => {
    fetchData();
  }, 5000);
  
  return () => clearInterval(interval); // Cleanup!
}, []);

// ✅ Correcto - cleanup de timeout
useEffect(() => {
  const timeout = setTimeout(() => {
    handleSearch();
  }, 400);
  
  return () => clearTimeout(timeout); // Cleanup!
}, [query]);
```

Monitor en DevTools:
- Abre "Performance" tab
- Graba session
- Busca renders innecesarios

---

### Problema: "State no actualiza"

**Causa**: State se modifica directamente sin usar setter.

**Soluciones**:

```typescript
// ❌ Incorrecto - mutación directa
messages[0].text = "nuevo"

// ✅ Correcto - crear nuevo array
setMessages([...messages])
setMessages(prev => [...prev, newMessage])
```

---

### Problema: "App se congela"

**Causa**: Loop infinito o cálculo pesado.

**Soluciones**:

```typescript
// ❌ Incorrecto - renderiza infinito
useEffect(() => {
  setMessages([...messages, newMessage]); // Sin dependencias!
});

// ✅ Correcto
useEffect(() => {
  fetchMessages();
}, []); // Dependencias correctas
```

Debug:
- Abre Console (F12)
- Busca mensajes repetidos
- Revisa Network tab para requests duplicadas

---

## 📞 Recursos Adicionales

- [React Debugging Guide](https://react.dev/learn/debugging)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Troubleshooting](https://vitejs.dev/guide/troubleshooting.html)
- [MDN Web Docs](https://developer.mozilla.org/es/)

---

## ✅ Checklist de Debugging

- [ ] Verificar consola del navegador (F12) sin errores
- [ ] Verificar tab Network para requests fallidas
- [ ] Verificar que el backend está ejecutándose
- [ ] Verificar que los puertos son correctos (5173, 8000)
- [ ] Verificar que CORS está habilitado
- [ ] Rein iciar el servidor (`npm run dev`)
- [ ] Limpiar cache (`npm cache clean`, localStorage)
- [ ] Re instalar dependencias si es necesario
- [ ] Verificar TypeScript (`npx tsc --noEmit`)
- [ ] Verificar linting (`npm run lint`)

---

## 💡 Tips de Debugging

1. **Usa DevTools efectivamente**:
   - F12 abre DevTools
   - Ctrl+Shift+E abre Network tab
   - Ctrl+Shift+C selecciona elemento

2. **Console logging útil**:
   ```javascript
   console.table(datos)        // Tabla
   console.group("Nombre")     // Agrupar
   console.time("label")       // Medir tiempo
   debugger                    // Breakpoint
   ```

3. **Network debugging**:
   - Filtra por XHR para ver solo AJAX
   - Guarda requests para análisis
   - Copia como cURL para testear

---

¡Si tu problema no está aquí, abre un issue en el repositorio con los detalles!
