# Setup Detallado - Test Agent

## 🔧 Instalación Paso a Paso

### Requisitos del Sistema

#### Windows
- **Node.js**: 16.0.0 o superior
- **npm**: 7.0.0 o superior (incluido con Node.js)
- **Git**: Última versión
- **RAM**: Mínimo 2GB (recomendado 4GB)
- **Espacio): 1GB libre

#### macOS
```bash
# Instalar Node.js con Homebrew
brew install node

# Verificar instalación
node --version  # v18.0.0 o superior
npm --version   # 8.0.0 o superior
```

#### Linux (Ubuntu/Debian)
```bash
# Actualizar índice de paquetes
sudo apt update

# Instalar Node.js
sudo apt install nodejs npm

# Verificar instalación
node --version
npm --version
```

---

## 📥 Paso 1: Clonar/Acceder al Proyecto

```bash
# Opción 1: Si aún no tienes el repositorio
git clone <repository-url>
cd Test_Agent

# Opción 2: Si ya estás en el directorio
cd c:\Users\Administraidorr\Documents\felipe\test_agent_perfecto\React_IA\Test_Agent
```

---

## 📦 Paso 2: Instalar Dependencias

### Instalación Estándar

```bash
# Instalar todas las dependencias
npm install

# Esto instalará:
# - react y react-dom
# - Herramientas de desarrollo
# - Dependencias de compilación
```

**Duración esperada**: 2-5 minutos (depende de conexión)

### Verificar Instalación

```bash
# Listar dependencias instaladas
npm list

# Verificar versiones principales
npm list react react-dom typescript
```

**Salida esperada**:
```
test-agent@0.0.0
├── react@19.2.0
├── react-dom@19.2.0
├── react-markdown@10.1.0
├── remark-gfm@4.0.1
└── ...
```

---

## 🚀 Paso 3: Verificar Configuración

### Archivos de Configuración Importantes

```typescript
// vite.config.ts
// ✓ Configurado correctamente con plugin de React

// tsconfig.json
// ✓ Configurado para React JSX

// eslint.config.js
// ✓ Reglas configuradas
```

### Verificar TypeScript

```bash
# Compilar sin errores de TypeScript
npx tsc --noEmit

# Debería mostrar "Successfully compiled"
```

---

## 🔌 Paso 4: Configurar Backend

### Requisitos del Backend

El proyecto requiere un backend ejecutándose en:
```
http://localhost:8000
```

### Configuración del Backend

Si tienes un backend FastAPI/Django/Express, asegúrate de:

1. **CORS Habilitada**:
   ```python
   # FastAPI ejemplo
   from fastapi.middleware.cors import CORSMiddleware
   
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["http://localhost:5173"],
       allow_credentials=True,
       allow_methods=["*"],
       allow_headers=["*"],
   )
   ```

2. **Puerto Correcto**: `8000`

3. **Endpoints Implementados**: Ver [API_ENDPOINTS.md](API_ENDPOINTS.md)

### Verifica la Conexión

```bash
# Probar conectividad con el backend
curl http://localhost:8000/webhooks/clientes/

# Debería retornar un JSON
```

---

## 🌐 Paso 5: Iniciar Servidor de Desarrollo

### Comando

```bash
npm run dev
```

### Salida Esperada

```
  VITE v7.2.4  ready in 345 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### Acceder a la Aplicación

1. Abre tu navegador
2. Navega a `http://localhost:5173/`
3. Deberías ver la aplicación funcionar

---

## ✅ Paso 6: Verificación de Funcionalidad

### Checklist de Verificación

- [ ] **UI Carga**
  - La interfaz se renderiza sin errores
  - Los estilos se aplican correctamente
  - El tema por defecto es oscuro

- [ ] **Chat Funciona**
  - Puedes escribir en el input de chat
  - El botón "Enviar" responde
  - Recibes respuesta del agente IA

- [ ] **Gestión de Clientes**
  - Se cargan los clientes al iniciar
  - Puedes buscar clientes
  - Puedes seleccionar un cliente

- [ ] **Gestión de Vehículos**
  - Se cargan los vehículos al iniciar
  - Puedes buscar vehículos
  - Puedes seleccionar un vehículo

- [ ] **Temas Funcionan**
  - Puedes cambiar entre tema oscuro y claro
  - La preferencia se guarda
  - Persiste al recargar

- [ ] **Consola Limpia**
  - No há errores en la consola del navegador
  - Los warnings son mínimos

### Consola del Navegador

Abre DevTools (F12) y verifica:

```javascript
// Debería haber estos tipos de logs
console.log("Clientes cargados: 5")
console.log("Autos cargados: 10")
console.log("Chat conectado")

// No debería haver errores como:
// Error: Failed to fetch http://localhost:8000...
// Uncaught TypeError: Cannot read properties of null
```

---

## 🔧 Paso 7: Compilar para Producción

### Comando

```bash
npm run build
```

### Salida Esperada

```
vite v7.2.4 building for production...
✓ 156 modules transformed.

dist/index.html                    0.47 kB │ gzip:  0.36 kB
dist/assets/index-xxx.css          xx.xx kB │ gzip:  xx.xx kB
dist/assets/index-xxx.js          xxx.xx kB │ gzip: xxx.xx kB
```

### Verificar Build

```bash
# Verificar que la carpeta dist fue creada
ls -la dist/

# Debería haber:
# - index.html
# - assets/ (carpeta con JS y CSS)
# - pefc.png (y otros assets)
```

### Preview de Build

```bash
npm run preview
```

Accede a `http://localhost:4173/` para ver la versión de producción local.

---

## 🐛 Solución de Problemas Comunes

### Error: "Port 5173 is already in use"

```bash
# Opción 1: Matar el proceso en el puerto
# Windows PowerShell
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5173
kill -9 <PID>

# Opción 2: Usar otro puerto
npx vite --port 3000
```

### Error: "Cannot find module 'react'"

```bash
# Reinstalar dependencias
rm -rf node_modules
npm install

# O limpiar y reinstalar
npm ci
```

### Error: "Backend connection refused"

```bash
# Verificar que el backend esté ejecutándose
curl http://localhost:8000/webhooks/clientes/

# Si no funciona:
# 1. Iniciar el backend en una terminal separada
# 2. Verificar que está en puerto 8000
# 3. Verificar CORS está habilitado
```

### Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

El backend necesita habilitar CORS. Ejemplo FastAPI:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Error: "TypeError: Cannot read properties of null"

Causa: Backend no retorna el formato esperado.

Solución:
1. Revisa la respuesta del API en DevTools Network
2. Verifica que esté retornando un array o el formato esperado
3. Compara con API_ENDPOINTS.md

### Tema no se guarda

```javascript
// En la consola del navegador
localStorage.clear()
// Recargar página
```

---

## 📊 Verificar Ambiente Completo

### Script de Verificación

```bash
# Crear archivo verify.sh (Linux/macOS)
cat > verify.sh << 'EOF'
echo "=== Verificación de Ambiente ==="
echo "Node.js:"
node --version
echo "npm:"
npm --version
echo "Dependencias instaladas:"
npm list --depth=0
echo "TypeScript:"
npx tsc --version
echo "=== Verificación Completada ==="
EOF

chmod +x verify.sh
./verify.sh
```

### Versiones Recomendadas

| Herramienta | Versión | Testado |
|-------------|---------|---------|
| Node.js | 18.17.0+ | ✓ |
| npm | 9.6.0+ | ✓ |
| TypeScript | 5.9.3 | ✓ |
| React | 19.2.0 | ✓ |
| Vite | 7.2.4 | ✓ |

---

## 🔐 Variables de Entorno

### Crear archivo .env (Opcional)

```bash
# .env
VITE_API_BASE_URL=http://localhost:8000
VITE_APP_NAME=Test Agent
```

### Usar en código

```typescript
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
```

---

## 💡 Tips y Trucos

### 1. Hot Module Replacement (HMR)

```typescript
// Los cambios se reflejan automáticamente
// Ejemplo: Modifica App.tsx y guarda (Ctrl+S)
// El navegador se actualiza automáticamente sin perder estado
```

### 2. Debugging en DevTools

```javascript
// Puedes poner breakpoints en la pestana Sources
// O usar console.log directo en el código
console.log("Cliente seleccionado:", clienteSeleccionado);
```

### 3. Comandos Útiles npm

```bash
# Ver scripts disponibles
npm run

# Ejecutar escriptí específico
npm run lint      # Verificar errores de código
npm run build     # Build para producción
npm run preview   # Ver preview de build

# Ver información del proyecto
npm info
```

---

## 🚀 Próximos Pasos

1. **Lee la documentación**:
   - [README.md](README.md) - Visión general
   - [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitectura
   - [API_ENDPOINTS.md](API_ENDPOINTS.md) - Endpoints disponibles

2. **Explora el código**:
   - Abre `src/App.tsx`
   - Revisa los hooks usados
   - Entiende el flujo de datos

3. **Comienza a desarrollar**:
   - Haz cambios pequeños
   - Usa HMR para ver cambios en vivo
   - Verifica con `npm run lint`

4. **Contribuye**:
   - Revisa [CONTRIBUTING.md](CONTRIBUTING.md)
   - Sigue los estándares de código
   - Envía un PR

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Comprueba la consola del navegador (F12)
3. Verifica que el backend está ejecutándose
4. Abre un issue en el repositorio

---

## ✅ Checklist Final

- [ ] Node.js instalado (v18+)
- [ ] npm instalado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Backend ejecutándose en puerto 8000
- [ ] `npm run dev` funciona sin errores
- [ ] Aplicación carga en http://localhost:5173/
- [ ] Chat conecta con backend
- [ ] ESLint pasa (`npm run lint`)
- [ ] Build genera sin errores (`npm run build`)

✨ ¡Si todo está OK, estás listo para desarrollar!
