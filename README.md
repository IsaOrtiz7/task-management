# Task Management System

Sistema completo de gestión de tareas con autenticación JWT.

## 🚀 Tecnologías

### Backend
- NestJS
- MongoDB + Mongoose
- JWT Authentication
- Swagger Documentation
- TypeScript

### Frontend (próximamente)
- React + Vite
- TailwindCSS
- Axios

## 📦 Instalación y ejecución

### Backend
```bash
cd backend
npm install
```

Configura las variables de entorno:
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de MongoDB Atlas.

Ejecuta el servidor:
```bash
npm run start:dev
```

### Documentación API (Swagger)
Una vez corriendo el servidor, visita:
```
http://localhost:3000/api
```

## 🔐 Endpoints principales

### Autenticación
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión

### Tareas (requieren JWT)
- `POST /tasks` - Crear tarea
- `GET /tasks` - Listar tareas del usuario
- `GET /tasks/:id` - Ver tarea específica
- `PATCH /tasks/:id` - Actualizar tarea
- `DELETE /tasks/:id` - Eliminar tarea

## 📝 Variables de entorno
```env
MONGODB_URI=tu_conexion_mongodb
JWT_SECRET=tu_secreto_jwt
JWT_EXPIRES_IN=7d
PORT=3000
```

## 👨‍💻 Desarrollo

Proyecto desarrollado como reto técnico para SENA Developer.

**Stack:** NestJS + MongoDB + React (próximamente)
