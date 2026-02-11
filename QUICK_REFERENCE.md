# Quick Reference - Referencia Rápida

## 🚀 Comandos Esenciales

```bash
# Instalación
npm install

# Desarrollo
npm run dev              # Inicia servidor (http://localhost:5173)

# Verificación
npm run lint            # Chequea errores de código
npm run build          # Compila para producción

# Preview
npm run preview         # Vista previa de build
```

---

## 📁 Estructura del Proyecto

```
Test_Agent/
├── src/
│   ├── App.tsx        # Componente principal
│   ├── App.css        # Estilos de App
│   ├── main.tsx       # Entrada React
│   ├── index.css      # Estilos globales
│   └── assets/        # Imágenes
├── public/            # Archivos estáticos
├── dist/              # Build producción (generado)
├── vite.config.ts     # Config Vite
├── tsconfig.json      # Config TypeScript
├── eslint.config.js   # Config ESLint
└── package.json       # Dependencias
```

---

## 🔌 URLs Importantes

```
Aplicación Frontend:    http://localhost:5173
Backend API:            http://localhost:8000
API Base:               http://localhost:8000/api/
Chat:                   http://localhost:8000/api/chat/
Historial:              http://localhost:8000/api/chat/historial/
Reset:                  http://localhost:8000/api/chat/reset/
Clientes Webhook:       http://localhost:8000/webhooks/clientes/
Autos Webhook:          http://localhost:8000/webhooks/autos/
Buscar Clientes:        http://localhost:8000/api/buscar-clientes/?search=
Buscar Autos:           http://localhost:8000/api/buscar-autos/?search=
```

---

## 📝 Tipos Principales

```typescript
interface Message {
  text: string;
  sender: "ai" | "user";
  loading?: boolean;
}

interface Cliente {
  id: number;
  Nombre: string;
  Apellido: string;
  Mail: string | null;
  Telefono: string | null;
  Rut: string;
  Metodo_Pago: string;
}

interface Auto {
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

---

## 🎯 Hooks Principales en App.tsx

| Hook | Purpose | Dependencias |
|------|---------|--------------|
| `useStatus(Message[])` | Historial de chat | `[]` |
| `useEffect` (Favicon) | Icono pestana | `[]` |
| `useEffect` (Tema) | Load theme | `[]` |
| `useEffect` (Sync) | Auto-sync data | `[search*]` |
| `useEffect` (Scroll) | Auto-scroll | `[messages]` |
| `useCallback` (Fetch*) | Fetch optimizado | `[search*]` |
| `useRef` (Timeout) | Debounce control | Manual |

---

## 🔄 Flujos Clave

### Chat Flow
```
Input → sendMessage() → POST /api/chat/
→ Response → Add to state → Render
```

### Search Flow
```
onChange → debounce 400ms → Fetch API
→ Filter state → Update UI
```

### Theme Flow
```
toggleTheme() → setState → localStorage
→ DOM attribute → CSS variables apply
```

---

## 📚 Archivos de Documentación

| Archivo | Contenido |
|---------|----------|
| **README.md** | Visión general y setup |
| **SETUP_GUIDE.md** | Instalación paso a paso |
| **ARCHITECTURE.md** | Diagrán y estructura interna |
| **API_ENDPOINTS.md** | Todos los endpoints disponibles |
| **CONTRIBUTING.md** | Cómo contribuir |
| **TROUBLESHOOTING.md** | Solución de problemas |
| **QUICK_REFERENCE.md** | Este archivo |

---

## 🐛 Troubleshooting Rápido

| Problema | Solución |
|----------|----------|
| Port 5173 en uso | `npm run dev -- --port 3000` |
| Module not found | `npm install` |
| Backend no conecta | Verifica `http://localhost:8000` |
| Tema no se guarda | `localStorage.clear()` |
| Cambios no aplican | Recarga página (F5) |
| ESLint error | `npm run lint -- --fix` |
| Build fallido | `rm -rf dist && npm run build` |

---

## 💻 DevTools Útiles

```javascript
// En la consola del navegador:

// Ver estado de tema
localStorage.getItem('theme')

// Limpiar todo
localStorage.clear()

// Ver mensajes
_messages  // Si agregaste a window

// Testear fetch
fetch('http://localhost:8000/webhooks/clientes/')
  .then(r => r.json())
  .then(console.log)

// Debug de React
// Abre DevTools → Components → Profiler
```

---

## 🔍 Network Debugging

**En DevTools (F12) > Network tab**:

1. Filtra por XHR (requests AJAX)
2. Haz una acción (enviar chat, buscar)
3. Busca la request en la lista
4. Revisa:
   - **Headers**: Parámetros enviados
   - **Response**: Respuesta del servidor
   - **Status**: Código HTTP (200, 404, 500, etc)

---

## 📊 Performance Tips

```typescript
// 1. Usa useCallback para funciones
const fetchData = useCallback(() => {}, [dependency])

// 2. Debounce búsquedas
setTimeout(() => setSearch(value), 400)

// 3. Cleanup efectos
useEffect(() => {
  return () => clearTimeout(id) // Cleanup!
}, [])

// 4. Evita re-renders
React.memo(Component)
```

---

## 🎨 CSS Variables (Tema)

```css
/* En index.css */
:root[data-theme="dark"] {
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
}

:root[data-theme="light"] {
  --bg-color: #white;
  --text-color: #000000;
}
```

**Aplicar**:
```javascript
document.documentElement.setAttribute('data-theme', 'light')
```

---

## 🔐 CORS Issue

**Error**: "No 'Access-Control-Allow-Origin' header"

**Solución (Backend)**:
```python
# FastAPI
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, 
  allow_origins=["http://localhost:5173"],
  allow_credentials=True)
```

---

## 📋 Testing Endpoints con cURL

```bash
# GET: Obtener clientes
curl http://localhost:8000/webhooks/clientes/

# GET: Buscar
curl "http://localhost:8000/api/buscar-clientes/?search=Juan"

# POST: Enviar mensaje
curl -X POST http://localhost:8000/api/chat/ \
  -H "Content-Type: application/json" \
  -d '{"message":"Hola"}'

# POST: Reset
curl -X POST http://localhost:8000/api/chat/reset/
```

---

## 🎯 Versiones Recomendadas

```json
{
  "Node.js": "18.17.0+",
  "npm": "9.6.0+",
  "react": "19.2.0",
  "typescript": "5.9.3",
  "vite": "7.2.4"
}
```

Ver versiones instaladas:
```bash
node --version
npm --version
npm list react typescript vite
```

---

## 📱 Responsive Design Breakpoints

Si modificas estilos, considera:
```css
/* Mobile */
@media (max-width: 480px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Desktop */
@media (min-width: 1024px) { }
```

---

## 🚀 Deployment Checklist

- [ ] `npm run lint` pasa sin errores
- [ ] `npm run build` compila sin fallos
- [ ] Cambiar `BASE_URL` a URL producción
- [ ] Habilitar CORS en backend para dominio producción
- [ ] Testear en navegador incógnito
- [ ] Verificar no hay password hardcodeadas
- [ ] Configurar HTTPS
- [ ] Minificar assets
- [ ] Caching estrategies
- [ ] Error logging en backend

---

## 🔗 Links Importantes

- [React 19 Docs](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [HTTP Status Codes](https://httpwg.org/specs/rfc7231.html#status.codes)

---

## 💡 Keyboard Shortcuts

| Acción | Shortcut |
|--------|----------|
| DevTools | F12 |
| Reload | F5 |
| Hard Reload | Ctrl+Shift+R |
| Select Element | Ctrl+Shift+C |
| Console | Ctrl+Shift+K |
| Network | Ctrl+Shift+E |
| Sources | Ctrl+Shift+P |

---

## 📞 When to Ask for Help

Ask for help when:
- Seguiste todos los pasos de SETUP_GUIDE.md y aún falla
- El error no está en TROUBLESHOOTING.md
- No entiendes la arquitectura después de leer ARCHITECTURE.md
- Necesitas agregar una endpoint nueva

Proporciona:
- Comando exacto que ejecutaste
- Mensaje de error completo
- Output de `npm --version` y `node --version`
- Screenshots si aplica

---

## ✨ Pro Tips

1. **Usa Prettier**: Auto-formatea código
   ```bash
   npm install -D prettier
   npx prettier --write src/
   ```

2. **Usa React DevTools**: Extension para Chrome/Firefox

3. **Test API con Postman/Insomnia**: Antes de debugar en app

4. **Usa source maps**: Para debugar código TypeScript

5. **Keep commits small**: Más fácil revertir si hay problemas

---

**¡Última actualización**: 2026-02-10 | **Versión**: 1.0
