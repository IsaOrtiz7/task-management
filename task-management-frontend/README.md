# 🎨 Task Management Frontend

Aplicación web moderna para gestión de tareas, construida con React, TailwindCSS y Vite.

## 📸 Screenshots

### Login
![Login Page](https://via.placeholder.com/800x400?text=Login+Page)

### Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard)

<!-- Reemplaza los placeholders con tus capturas reales -->

---

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación
- **TailwindCSS** - Framework de CSS
- **Axios** - Cliente HTTP
- **Context API** - Manejo de estado global

---

## ✨ Características

- ✅ Autenticación de usuarios (Login/Register)
- ✅ Dashboard interactivo de tareas
- ✅ Crear, editar y eliminar tareas
- ✅ Filtros por estado (Todas, Pendientes, En Progreso, Completadas)
- ✅ Rutas protegidas
- ✅ Diseño responsive
- ✅ Feedback visual (loading, errores)
- ✅ Persistencia de sesión con localStorage

---

## 📋 Requisitos previos

- Node.js v18 o superior
- npm o yarn
- Backend API corriendo

---

## 🚀 Instalación

1. **Clonar el repositorio**

git clone 
cd task-management-frontend


2. **Instalar dependencias**

npm install


3. **Configurar la URL del backend**

Edita `src/services/api.js` y actualiza la URL:
```javascript
const API_URL = 'http://localhost:3000'; // O tu URL de producción
```

4. **Iniciar el servidor de desarrollo**

npm run dev


La aplicación estará corriendo en `http://localhost:5173`

---

## 📦 Estructura del proyecto

src/
├── components/          # Componentes reutilizables
│   └── ProtectedRoute.jsx
├── context/             # Context API
│   └── AuthContext.jsx
├── pages/               # Páginas principales
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── services/            # Servicios y APIs
│   └── api.js
├── App.jsx              # Componente principal
├── main.jsx             # Entry point
└── index.css            # Estilos globales


---

## 🎯 Funcionalidades

### Autenticación
- Registro de nuevos usuarios
- Login con email y contraseña
- Persistencia de sesión
- Cierre de sesión

### Gestión de Tareas
- Crear tareas con título, descripción, estado y fecha
- Editar tareas existentes
- Eliminar tareas
- Filtrar tareas por estado
- Visualización con cards responsivas

---

## 🎨 Diseño

El diseño utiliza TailwindCSS con:
- Gradientes modernos
- Sombras y efectos hover
- Diseño responsive (móvil, tablet, desktop)
- Paleta de colores azul-morado
- Tipografía clara y legible

---

## 🔧 Scripts disponibles

npm run dev          # Inicia servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build de producción
npm run lint         # Ejecuta linter


---

## 🌐 Variables de entorno

Si deseas usar variables de entorno, crea `.env`:

VITE_API_URL=http://localhost:3000


Y úsalas en el código:

const API_URL = import.meta.env.VITE_API_URL;


---

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (< 640px)
- 📱 Tablets (640px - 1024px)
- 💻 Desktop (> 1024px)

---

## 🐛 Troubleshooting

### Error de CORS
- Asegúrate de que el backend tenga CORS habilitado
- Verifica que la URL del backend sea correcta

### Token expirado
- El token JWT expira después de 7 días
- Cierra sesión y vuelve a iniciar sesión

---

## 🚀 Deploy

### Vercel (Recomendado)

npm install -g vercel
vercel


### Netlify

npm run build
# Sube la carpeta dist/


**Importante:** Actualiza la URL del backend en producción.

---

## 👤 Autor

Isaac Ortiz - LinkedIn | (https://www.linkedin.com/in/isaacortiz7/) - GitHub | (https://github.com/IsaOrtiz7)