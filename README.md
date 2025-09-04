# Sistema de Reclamos de Servicios Públicos

API REST para gestionar reclamos relacionados con servicios públicos (energía, agua, internet, gas).


## Características

- Gestión de usuarios
- Creación y gestión de reclamos
- Actualización de estados por operadores
- Base de datos MongoDB
- DTOs para validación de datos
- Nombres en español

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno en `.env`:
```
APP_PORT=3000
APP_HOSTNAME=http://localhost
MONGODB_URI=mongodb://localhost:27017/reto1
DATABASE_NAME=reto1
```

3. Asegurarse de que MongoDB esté ejecutándose

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

## Endpoints

### Usuarios (`/api/usuarios`)


### Reclamos (`/api/reclamos`)


# Guía para probar la API de Reclamos de Servicios Públicos

Esta API permite registrar y gestionar reclamos relacionados con servicios públicos (energía, agua, internet, gas, otros). Utiliza MongoDB para la persistencia de datos.

## Endpoints principales

### Usuarios
- **Crear usuario:** `POST /api/usuarios`
- **Listar usuarios:** `GET /api/usuarios`
- **Actualizar usuario:** `PUT /api/usuarios/:id`

### Reclamos
- **Crear reclamo:** `POST /api/reclamos`
- **Listar reclamos:** `GET /api/reclamos`
- **Actualizar reclamo:** `PUT /api/reclamos/:id`
- **Cambiar estado de reclamo:** `PATCH /api/reclamos/:id/estado`

## Ejemplo de uso en Postman

### 1. Crear usuario
**Método:** POST  
**URL:** `http://localhost:3000/api/usuarios`
**Body (JSON):**
```json
{
  "nombreCompleto": "Juan Perez",
  "documentoIdentidad": "123456789",
  "direccion": "Calle 123 #45-67",
  "telefono": "3001234567",
  "email": "juan.perez@email.com"
}
```

### 2. Crear reclamo
**Método:** POST  
**URL:** `http://localhost:3000/api/reclamos`
**Body (JSON):**
```json
{
  "usuarioId": "ID_DEL_USUARIO", // Usa el _id retornado al crear el usuario
  "tipoServicio": "agua",
  "descripcion": "No hay agua desde hace 2 días",
  "estado": "Abierto"
}
```

### 3. Listar reclamos
**Método:** GET  
**URL:** `http://localhost:3000/api/reclamos`

### 4. Actualizar reclamo
**Método:** PUT  
**URL:** `http://localhost:3000/api/reclamos/ID_DEL_RECLAMO`
**Body (JSON):**
```json
{
  "descripcion": "No hay agua desde hace 3 días",
  "tipoServicio": "agua"
}
```

### 5. Cambiar estado de reclamo
**Método:** PATCH  
**URL:** `http://localhost:3000/api/reclamos/ID_DEL_RECLAMO/estado`
**Body (JSON):**
```json
{
  "estado": "Resuelto"
}
```

## Proceso de prueba en Postman

1. **Crear usuario** → Copia el _id del usuario creado.
2. **Crear reclamo** → Usa el _id del usuario en el campo `usuarioId`.
3. **Listar reclamos** → Verifica que el reclamo aparece.
4. **Actualizar reclamo** → Modifica la descripción o tipo de servicio.
5. **Cambiar estado** → Cambia el estado del reclamo (por ejemplo, a "Resuelto").
6. **Listar reclamos** → Verifica que el estado cambió.

## Notas importantes

- Usa el formato JSON en el body de las peticiones POST, PUT y PATCH.
- El campo `usuarioId` debe ser el _id generado por MongoDB al crear el usuario.
- Los estados válidos para los reclamos son: `"Abierto"`, `"En proceso"`, `"Resuelto"`, `"Cerrado"`.

---
Si tienes dudas sobre cómo probar algún endpoint, revisa los ejemplos o consulta la documentación de la API.

## Estructura de Datos

### Usuario
```json
{
  "nombre": "string",
  "documento": "string",
  "direccion": "string",
  "telefono": "string",
  "email": "string"
}
```

### Reclamo

# Set de pruebas para la API de Reclamos

## 1. Crear usuario
- **Método:** POST
- **URL:** `http://localhost:3000/api/usuarios`
- **Body:**
```json
{
  "nombreCompleto": "Ana Gómez",
  "documentoIdentidad": "987654321",
  "direccion": "Av. Siempre Viva 742",
  "telefono": "3109876543",
  "email": "ana.gomez@email.com"
}
```
- **Esperado:** Respuesta con el usuario creado y su `_id`.

## 2. Crear reclamo
- **Método:** POST
- **URL:** `http://localhost:3000/api/reclamos`
- **Body:**
```json
{
  "usuarioId": "ID_DEL_USUARIO", // Usa el _id del usuario creado
  "tipoServicio": "gas",
  "descripcion": "Fuga de gas en la cocina",
  "estado": "Abierto"
}
```
- **Esperado:** Respuesta con el reclamo creado y su `_id`.

## 3. Listar reclamos
- **Método:** GET
- **URL:** `http://localhost:3000/api/reclamos`
- **Esperado:** Array con todos los reclamos registrados.

## 4. Actualizar reclamo
- **Método:** PUT
- **URL:** `http://localhost:3000/api/reclamos/ID_DEL_RECLAMO`
- **Body:**
```json
{
  "descripcion": "Fuga de gas detectada y reportada",
  "tipoServicio": "gas"
}
```
- **Esperado:** Reclamo actualizado.

## 5. Cambiar estado de reclamo
- **Método:** PATCH
- **URL:** `http://localhost:3000/api/reclamos/ID_DEL_RECLAMO/estado`
- **Body:**
```json
{
  "estado": "Resuelto"
}
```
- **Esperado:** Estado del reclamo actualizado.

## 6. Listar usuarios
- **Método:** GET
- **URL:** `http://localhost:3000/api/usuarios`
- **Esperado:** Array con todos los usuarios registrados.

## 7. Obtener reclamos por usuario
- **Método:** GET
- **URL:** `http://localhost:3000/api/reclamos/usuario/ID_DEL_USUARIO`
- **Esperado:** Array con los reclamos del usuario.
  "descripcion": "string",
  "estado": "Abierto|En proceso|Resuelto|Cerrado"
}
```

## Estados de Reclamo

- **Abierto**: Reclamo recién creado
- **En proceso**: Reclamo siendo atendido
- **Resuelto**: Reclamo solucionado
- **Cerrado**: Reclamo finalizado
