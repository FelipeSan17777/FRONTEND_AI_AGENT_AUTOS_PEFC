# Guía de Contribución

## 🤝 Cómo Contribuir al Proyecto

Gracias por tu interés en contribuir a Test Agent. Esta guía te ayudará a entender cómo trabajar en este proyecto.

---

## 📋 Tabla de Contenidos

1. [Reporte de Bugs](#-reporte-de-bugs)
2. [Sugerencias de Mejoras](#-sugerencias-de-mejoras)
3. [Proceso de Desarrollo](#-proceso-de-desarrollo)
4. [Estándares de Código](#-estándares-de-código)
5. [Envío de Pull Requests](#-envío-de-pull-requests)
6. [Convenciones de Commits](#-convenciones-de-commits)

---

## 🐛 Reporte de Bugs

### Antes de Reportar
- Verifica que el bug no haya sido reportado antes
- Asegúrate de usar la última versión del código
- Intenta reproducir el bug en el ambiente de desarrollo

### Cómo Reportar
Crea un issue con la siguiente información:

```markdown
## Descripción
[Descripción clara del bug]

## Pasos para Reproducir
1. [Primer paso]
2. [Segundo paso]
3. [...]

## Comportamiento Esperado
[Qué debería suceder]

## Comportamiento Actual
[Qué sucede en realidad]

## Ambiente
- Node.js: [versión]
- npm/yarn: [versión]
- SO: [Sistema Operativo]
- Navegador: [navegador y versión]

## Screenshots
[Si aplica]

## Log de Errores
\`\`\`
[Pegue el error completo de la consola]
\`\`\`
```

---

## 💡 Sugerencias de Mejoras

### Antes de Sugerir
- Verifica que la mejora no exista ya
- Considera el alcance del proyecto
- Piensa en cómo afectaría la experiencia del usuario

### Cómo Sugerir
```markdown
## Resumen
[Descripción breve de la mejora]

## Motivación
[Por qué es importante esta mejora]

## Solución Propuesta
[Cómo se podría implementar]

## Alternativas Consideradas
[Otras formas de resolver esto]

## Impacto
[Cómo afectaría a los usuarios]
```

---

## 🚀 Proceso de Desarrollo

### 1. Configuración del Ambiente

```bash
# Clonar el repositorio
git clone <repo-url>
cd Test_Agent

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### 2. Crear una Rama

```bash
# Actualizar main
git checkout main
git pull origin main

# Crear rama para tu contribución
git checkout -b feature/descripcion-corta
# o
git checkout -b bugfix/descripcion-corta
```

**Naming Convention**:
- Features: `feature/nombre-descriptivo`
- Bug fixes: `bugfix/descripcion-del-bug`
- Refactoring: `refactor/descripcion`
- Documentación: `docs/tema`

### 3. Hacer Cambios

- Escribe código limpio y bien documentado
- Mantén commits pequeños y con mensajes descriptivos
- Sigue los estándares de código (ver siguiente sección)

### 4. Testing Local

```bash
# Lint del código
npm run lint

# Build para producción
npm run build

# Preview de la build
npm run preview
```

### 5. Actualizar Documentación

Si tus cambios afectan:
- Funcionalidad → Actualiza README.md
- Arquitectura → Actualiza ARCHITECTURE.md
- APIs → Actualiza API_ENDPOINTS.md

---

## 📐 Estándares de Código

### TypeScript

✅ **Bien**:
```typescript
interface User {
  id: number;
  name: string;
  email: string | null;
}

const fetchUser = async (id: number): Promise<User> => {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
};
```

❌ **Mal**:
```typescript
const fetchUser = async (id) => {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
};
```

### Reglas TypeScript

1. **Siempre usa tipos explícitos**
   ```typescript
   const isLoading: boolean = false;
   const items: Item[] = [];
   ```

2. **Evita `any`**
   ```typescript
   // ❌ No
   const data: any = response;
   
   // ✅ Sí
   const data: ChatMessage[] = response;
   ```

3. **Usa interfaces para estructuras de datos**
   ```typescript
   interface Cliente {
     id: number;
     Nombre: string;
     Rut: string;
   }
   ```

### React/JSX

✅ **Bien**:
```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled}>
    {label}
  </button>
);
```

❌ **Mal**:
```typescript
const Button = ({ label, onClick }) => (
  <button onClick={onClick}>
    {label}
  </button>
);
```

### Hooks

✅ **Bien**:
```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    handleSearch(query);
  }, 400);

  return () => clearTimeout(timer);
}, [query]);
```

❌ **Mal**:
```typescript
useEffect(() => {
  setTimeout(() => {
    handleSearch(query);
  }, 400);
  // Falta cleanup!
}, [query]);
```

### Nombres de Variables

```typescript
// ✅ Descriptivos
const isLoadingClientes = true;
const clientesFiltrados: Cliente[] = [];
const handleSearchClienteChange = () => {};

// ❌ Confusos
const loading = true;
const clients = [];
const search = () => {};
```

### Comentarios

```typescript
// ✅ Útiles
// Debounce de 400ms para evitar llamadas API excesivas
const handleSearchClienteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  // ...
};

// ❌ Obvios
// Cuando se hace clic, llamar a la función
button.onClick(() => handleClick());
```

### ESLint

Todos los archivos deben pasar ESLint:

```bash
npm run lint
```

Para auto-corregir problemas:
```bash
npm run lint -- --fix
```

---

## 📤 Envío de Pull Requests

### Antes de Enviar

1. **Asegúrate de que tu rama esté actualizada**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Verifica que pasen todas las verificaciones**
   ```bash
   npm run lint
   npm run build
   ```

3. **Escribe un buen título y descripción**

### Plantilla de PR

```markdown
## Descripción
[Descripción clara de los cambios]

## Tipo de Cambio
- [ ] Bug fix (cambio que soluciona un problema)
- [ ] Nueva feature (cambio que agrega funcionalidad)
- [ ] Breaking change (cambio que causa incompatibilidad)
- [ ] Documentación

## Cambios Realizados
- [Cambio 1]
- [Cambio 2]
- [...]

## Cómo Testear
1. [Primer paso]
2. [Segundo paso]
3. [...]

## Screenshots
[Si aplica]

## Checklist
- [ ] Mi código sigue los estándares de este proyecto
- [ ] He actualizado la documentación si es necesario
- [ ] No he añadido dependencias no necesarias
- [ ] He testeado los cambios localmente
- [ ] ESLint pasa sin errores
- [ ] La build producción se completa correctamente
```

---

## 📝 Convenciones de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/)

### Formato

```
<tipo>[escopo opcional]: <descripción>

[cuerpo opcional]

[pie de página opcional]
```

### Tipos

- **feat**: Una nueva feature
- **fix**: Solución de un bug
- **docs**: Cambios en documentación
- **style**: Cambios de formato (no afectan funcionalidad)
- **refactor**: Cambios de código que no agregan features ni fix bugs
- **perf**: Cambios que mejoran rendimiento
- **test**: Agregar o modificar tests
- **chore**: Cambios en build tools o dependencias

### Ejemplos

```bash
git commit -m "feat: agregar búsqueda de clientes con debounce"

git commit -m "fix: corregir scroll automático en mensajes"

git commit -m "docs: actualizar guía de instalación"

git commit -m "refactor: extraer lógica de chat en custom hook"

git commit -m "style: aplicar eslint fixes"

git commit -m "perf: optimizar renderizado de lista de clientes"
```

### Commit Good Practices

```bash
# ✅ Bien: Commits pequeños y bien descritos
git commit -m "fix: corregir debounce de búsqueda
- Aumentar timeout de 300ms a 400ms
- Limpiar timeout anterior antes de iniciar uno nuevo"

# ❌ Mal: Commits demasiado grandes
git commit -m "cambios varios"

# ❌ Mal: Commits sin descripción clara
git commit -m "arreglos"
```

---

## 🔄 Revisión de Código

### Qué Esperamos

- Código limpio y bien documentado
- Cambios enfocados en un objetivo
- Tests (cuando aplique)
- Documentación actualizada
- Commits bien descritos

### Responder a Comentarios

- **Con respeto y constructivamente**
- **Haz cambios o explica tu razonamiento**
- **Marca conversaciones como resueltas**
- **Re-solicita revisión cuando terminado**

---

## 🎓 Recursos para Aprender

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Workflow](https://git-scm.com/book/es/v2)

---

## ❓ ¿Preguntas?

Si tienes dudas sobre cómo contribuir:
1. Revisa la documentación del proyecto
2. Abre una issue con tu pregunta
3. Contacta al equipo de desarrollo

---

## ✨ Gracias por Contribuir

Tu contribución ayuda a mejorar este proyecto para todos. ¡Apreciamos tu tiempo y esfuerzo!
