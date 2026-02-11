# Guía de Endpoints de API

## 🔌 Base URL

```
http://localhost:8000
```

> En producción, cambiar en la variable `BASE_URL` del archivo `src/App.tsx`

---

## 📋 Endpoints de Chat

### 1. Enviar Mensaje al Agente

**Endpoint**: `POST /api/chat/`

**Descripción**: Envía un mensaje al agente de IA y obtiene la respuesta

**Headers**:
```http
Content-Type: application/json
```

**Body** (Request):
```json
{
  "message": "¿Cuál es el modelo del auto de cliente X?",
  "context": {
    "cliente_id": 1,
    "auto_id": 5
  }
}
```

**Respuesta** (200 OK):
```json
{
  "response": "El cliente tiene un Toyota Corolla 2023...",
  "status": "success"
}
```

**Códigos de Respuesta**:
- `200 OK` - Mensaje procesado correctamente
- `400 Bad Request` - Formato de request inválido
- `500 Internal Server Error` - Error del agente

---

### 2. Obtener Historial de Chat

**Endpoint**: `GET /api/chat/historial/`

**Descripción**: Obtiene todo el historial de conversaciones guardado en el servidor

**Headers**:
```http
Content-Type: application/json
```

**Respuesta** (200 OK):
```json
{
  "historial": [
    {
      "text": "Hola, necesito información sobre un cliente",
      "sender": "user"
    },
    {
      "text": "Claro, puedo ayudarte. ¿Cuál es el nombre o RUT del cliente?",
      "sender": "ai"
    }
  ]
}
```

---

### 3. Reiniciar Chat (Reset)

**Endpoint**: `POST /api/chat/reset/`

**Descripción**: Borra el historial del chat y reinicia la memoria del agente

**Headers**:
```http
Content-Type: application/json
```

**Respuesta** (200 OK):
```json
{
  "message": "Chat reiniciado correctamente",
  "status": "success"
}
```

---

## 🔗 Webhooks de Sincronización

### 1. Obtener Listado de Clientes

**Endpoint**: `GET /webhooks/clientes/`

**Descripción**: Obtiene todos los clientes registrados en el sistema

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Nombre": "Juan",
    "Apellido": "Pérez",
    "Mail": "juan.perez@example.com",
    "Telefono": "+56912345678",
    "Rut": "12345678-9",
    "Metodo_Pago": "Tarjeta de Crédito"
  },
  {
    "id": 2,
    "Nombre": "María",
    "Apellido": "López",
    "Mail": "maria.lopez@example.com",
    "Telefono": "+56987654321",
    "Rut": "98765432-1",
    "Metodo_Pago": "Transferencia Bancaria"
  }
]
```

---

### 2. Obtener Listado de Vehículos

**Endpoint**: `GET /webhooks/autos/`

**Descripción**: Obtiene todos los vehículos disponibles en el inventario

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Tipo": "Sedán",
    "Marca": "Toyota",
    "Modelo": "Corolla",
    "Color": "Blanco",
    "Precio": 25000000,
    "Ano": 2023,
    "Estado": true
  },
  {
    "id": 2,
    "Tipo": "SUV",
    "Marca": "Honda",
    "Modelo": "CR-V",
    "Color": "Negro",
    "Precio": 35000000,
    "Ano": 2024,
    "Estado": true
  }
]
```

---

## 🔍 Endpoints de Búsqueda

### 1. Buscar Clientes

**Endpoint**: `GET /api/buscar-clientes/?search={query}`

**Descripción**: Busca clientes por nombre, de correo, RUT, teléfono, etc.

**Parámetros Query**:
- `search` (string, requerido) - Término a buscar

**Ejemplos**:
```
GET /api/buscar-clientes/?search=Juan
GET /api/buscar-clientes/?search=12345678-9
GET /api/buscar-clientes/?search=juan.perez
```

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Nombre": "Juan",
    "Apellido": "Pérez",
    "Mail": "juan.perez@example.com",
    "Telefono": "+56912345678",
    "Rut": "12345678-9",
    "Metodo_Pago": "Tarjeta de Crédito"
  }
]
```

---

### 2. Buscar Vehículos

**Endpoint**: `GET /api/buscar-autos/?search={query}`

**Descripción**: Busca vehículos por marca, modelo, tipo, color, etc.

**Parámetros Query**:
- `search` (string, requerido) - Término a buscar

**Ejemplos**:
```
GET /api/buscar-autos/?search=Toyota
GET /api/buscar-autos/?search=Corolla
GET /api/buscar-autos/?search=Blanco
```

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Tipo": "Sedán",
    "Marca": "Toyota",
    "Modelo": "Corolla",
    "Color": "Blanco",
    "Precio": 25000000,
    "Ano": 2023,
    "Estado": true
  }
]
```

---

## 📝 Endpoints CRUD de Clientes

### 1. Obtener Todos los Clientes

**Endpoint**: `GET /api/clientes/`

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Nombre": "Juan",
    "Apellido": "Pérez",
    "Mail": "juan.perez@example.com",
    "Telefono": "+56912345678",
    "Rut": "12345678-9",
    "Metodo_Pago": "Tarjeta de Crédito"
  }
]
```

### 2. Crear Nuevo Cliente

**Endpoint**: `POST /api/clientes/`

**Body** (Request):
```json
{
  "Nombre": "Carlos",
  "Apellido": "Rodríguez",
  "Mail": "carlos.rodriguez@example.com",
  "Telefono": "+56998765432",
  "Rut": "55555555-5",
  "Metodo_Pago": "Efectivo"
}
```

**Respuesta** (201 Created):
```json
{
  "id": 3,
  "Nombre": "Carlos",
  "Apellido": "Rodríguez",
  "Mail": "carlos.rodriguez@example.com",
  "Telefono": "+56998765432",
  "Rut": "55555555-5",
  "Metodo_Pago": "Efectivo"
}
```

### 3. Obtener Cliente por ID

**Endpoint**: `GET /api/clientes/{id}`

**Ejemplo**: `GET /api/clientes/1`

**Respuesta** (200 OK):
```json
{
  "id": 1,
  "Nombre": "Juan",
  "Apellido": "Pérez",
  "Mail": "juan.perez@example.com",
  "Telefono": "+56912345678",
  "Rut": "12345678-9",
  "Metodo_Pago": "Tarjeta de Crédito"
}
```

### 4. Actualizar Cliente

**Endpoint**: `PUT /api/clientes/{id}`

**Ejemplo**: `PUT /api/clientes/1`

**Body** (Request):
```json
{
  "Nombre": "Juan",
  "Apellido": "Pérez González",
  "Mail": "juan.perez.g@example.com",
  "Telefono": "+56912345678",
  "Rut": "12345678-9",
  "Metodo_Pago": "Tarjeta de Débito"
}
```

**Respuesta** (200 OK):
```json
{
  "id": 1,
  "Nombre": "Juan",
  "Apellido": "Pérez González",
  "Mail": "juan.perez.g@example.com",
  "Telefono": "+56912345678",
  "Rut": "12345678-9",
  "Metodo_Pago": "Tarjeta de Débito"
}
```

### 5. Eliminar Cliente

**Endpoint**: `DELETE /api/clientes/{id}`

**Ejemplo**: `DELETE /api/clientes/1`

**Respuesta** (204 No Content)

---

## 🚗 Endpoints CRUD de Vehículos

### 1. Obtener Todos los Vehículos

**Endpoint**: `GET /api/autos/`

**Respuesta** (200 OK):
```json
[
  {
    "id": 1,
    "Tipo": "Sedán",
    "Marca": "Toyota",
    "Modelo": "Corolla",
    "Color": "Blanco",
    "Precio": 25000000,
    "Ano": 2023,
    "Estado": true
  }
]
```

### 2. Crear Nuevo Vehículo

**Endpoint**: `POST /api/autos/`

**Body** (Request):
```json
{
  "Tipo": "Sedán",
  "Marca": "Hyundai",
  "Modelo": "Elantra",
  "Color": "Azul",
  "Precio": 20000000,
  "Ano": 2023,
  "Estado": true
}
```

**Respuesta** (201 Created):
```json
{
  "id": 3,
  "Tipo": "Sedán",
  "Marca": "Hyundai",
  "Modelo": "Elantra",
  "Color": "Azul",
  "Precio": 20000000,
  "Ano": 2023,
  "Estado": true
}
```

### 3. Obtener Vehículo por ID

**Endpoint**: `GET /api/autos/{id}`

**Ejemplo**: `GET /api/autos/1`

**Respuesta** (200 OK):
```json
{
  "id": 1,
  "Tipo": "Sedán",
  "Marca": "Toyota",
  "Modelo": "Corolla",
  "Color": "Blanco",
  "Precio": 25000000,
  "Ano": 2023,
  "Estado": true
}
```

### 4. Actualizar Vehículo

**Endpoint**: `PUT /api/autos/{id}`

**Ejemplo**: `PUT /api/autos/1`

**Body** (Request):
```json
{
  "Tipo": "Sedán",
  "Marca": "Toyota",
  "Modelo": "Corolla",
  "Color": "Gris",
  "Precio": 26000000,
  "Ano": 2024,
  "Estado": true
}
```

**Respuesta** (200 OK):
```json
{
  "id": 1,
  "Tipo": "Sedán",
  "Marca": "Toyota",
  "Modelo": "Corolla",
  "Color": "Gris",
  "Precio": 26000000,
  "Ano": 2024,
  "Estado": true
}
```

### 5. Eliminar Vehículo

**Endpoint**: `DELETE /api/autos/{id}`

**Ejemplo**: `DELETE /api/autos/1`

**Respuesta** (204 No Content)

---

## 🔐 Autenticación y Cookies

Todos los endpoints requieren que las cookies de sesión estén incluidas en las requests:

```javascript
fetch(url, {
  credentials: "include"  // Importante para mantener sesión
})
```

---

## ⏱️ Timeouts y Límites

| Concepto | Valor |
|----------|-------|
| Timeout de Request | 30 segundos |
| Debounce de Búsqueda | 400ms |
| Sincronización Periódica | 30 segundos |
| Máximo de Mensajes en Historial | Sin límite |

---

## 🧪 Testeo de Endpoints

### Usando cURL

```bash
# Chat - Enviar mensaje
curl -X POST http://localhost:8000/api/chat/ \
  -H "Content-Type: application/json" \
  -d '{"message": "Hola"}' \
  -c cookies.txt \
  -b cookies.txt

# Obtener historial
curl http://localhost:8000/api/chat/historial/ \
  -b cookies.txt

# Buscar clientes
curl "http://localhost:8000/api/buscar-clientes/?search=Juan"
```

### Usando Postman/Insomnia

1. Importar la URL base: `http://localhost:8000`
2. Crear collection de pruebas
3. Guardar cookies de sesión automáticamente
4. Usar variables de entorno para base URL

---

## 📊 Códigos de Respuesta HTTP

| Código | Significado | Acción |
|--------|-------------|--------|
| 200 | OK | Operación exitosa |
| 201 | Created | Recurso creado exitosamente |
| 204 | No Content | Operación completada sin contenido |
| 400 | Bad Request | Formato de request inválido |
| 401 | Unauthorized | Autenticación requerida |
| 404 | Not Found | Recurso no encontrado |
| 500 | Server Error | Error en el servidor |

---

## 💡 Recomendaciones de Uso

1. **Cachear Datos**: Implementar cache local para reducir requests
2. **Offline Mode**: Guardar datos locales para modo offline
3. **Rate Limiting**: Respetar límites de rate en búsquedas
4. **Error Handling**: Implementar retry logic para requests fallidas
5. **Logging**: Registrar requests en desarrollo para debugging
