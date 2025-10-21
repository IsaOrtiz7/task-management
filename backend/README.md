# Task Management API

API REST para gestión de tareas con autenticación JWT, construida con NestJS, MongoDB y TypeScript.

## Screenshots



### Swagger Documentation

Capturas que demuestran los endpoints con total funcionalidad.

- (https://ibb.co/n8YcDDt7)
- (https://ibb.co/fYdnqrjY)

---

## Tecnologías

- **NestJS** - Framework progresivo de Node.js
- **MongoDB** - Base de datos NoSQL.
- **Mongoose** - ODM para MongoDB.
- **JWT** - Autenticación mediante tokens.
- **Swagger** - Documentación interactiva de API.
- **TypeScript** - Tipado estático.
- **Bcrypt** - Encriptación de contraseñas.
- **Class Validator** - Validación de DTOs.

---

## Características

- Autenticación y autorización con JWT.
- CRUD completo de tareas.
- Cada usuario solo puede ver/editar sus propias tareas.
- Validación de datos con DTOs.
- Documentación interactiva con Swagger.
- Estados de tareas (pending, in-progress, completed).
- Manejo de errores robusto.
- Arquitectura modular y escalable.

---

## Requisitos previos

- Node.js v18 o superior.
- npm o yarn.
- Cuenta en MongoDB Atlas (o MongoDB local).

---

## Instalación

1. **Clonar el repositorio**

git clone 
cd backend


2. **Instalar dependencias**

npm install


3. **Configurar variables de entorno**

(Por motivos de confidencialidad en asegurar la privacidad de los datos del API, al igual que cualquier usuario al registrarse a la plataforma, se mantendrán los ejemplos bajo denominaciones alusivas a lo que en realidad son los links y tokens de seguridad de Task Management).

Crear archivo `.env` en la raíz:

MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/task-management
JWT_SECRET=SuperSecretNobodyKnowsIt
JWT_EXPIRES_IN=7d
PORT=3000


4. **Iniciar el servidor**

# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod


El servidor estará corriendo en (http://localhost:3000)

---

## Documentación API (Swagger)

Una vez iniciado el servidor, accede a:

(http://localhost:3000/api)


Aquí encontrarás la documentación interactiva completa de todos los endpoints. Las capturas que demuestran el funcionamiento se encuentran al inicio del README.

---

## Endpoints principales

### Autenticación

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Registrar nuevo usuario | No |
| POST | `/auth/login` | Iniciar sesión | No |

### Tareas

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/tasks` | Listar tareas del usuario | Sí |
| POST | `/tasks` | Crear nueva tarea | Sí |
| GET | `/tasks/:id` | Obtener tarea específica | Sí |
| PATCH | `/tasks/:id` | Actualizar tarea | Sí |
| DELETE | `/tasks/:id` | Eliminar tarea | Sí |

---

## Estructura del proyecto

backend/
├── src/
│   ├── auth/              # Módulo de autenticación
│   │   ├── dto/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── jwt.strategy.ts
│   │   └── jwt-auth.guard.ts
│   ├── users/             # Módulo de usuarios
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── tasks/             # Módulo de tareas
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── tasks.controller.ts
│   │   ├── tasks.service.ts
│   │   └── tasks.module.ts
│   ├── app.module.ts      # Módulo principal
│   └── main.ts            # Entry point
├── .env                   # Variables de entorno
├── package.json
└── tsconfig.json


---

## Pruebas

Se puede probar los endpoints usando:

- **Swagger UI**: (http://localhost:3000/api)
- **Thunder Client**: (VS Code)
- **Postman**
- **curl**

### Ejemplo con curl:

# Registrar usuario
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@example.com","password":"123456"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"juan@example.com","password":"123456"}'

# Crear tarea (requiere token)
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{"title":"Mi tarea","status":"pending"}'


---

## Seguridad

- Contraseñas encriptadas con bcrypt.
- Autenticación stateless con JWT.
- Validación de datos en todos los endpoints.
- CORS habilitado.
- Protección de rutas sensibles.

---

## Troubleshooting

### Error de conexión a MongoDB
- Verifica que el `MONGODB_URI` sea correcto.
- Asegúrate de tener acceso de red (0.0.0.0/0 en MongoDB Atlas).
- Verifica usuario y contraseña.

### Error 401 en endpoints protegidos
- Verifica que estés enviando el token en el header: `Authorization: Bearer <token>`.
- Asegúrate de que el token no haya expirado.

---

## Autor

Isaac Ortiz - LinkedIn | (https://www.linkedin.com/in/isaacortiz7/) - GitHub | (https://github.com/IsaOrtiz7)
