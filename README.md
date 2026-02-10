# TOTP Authenticator Frontend

Aplicación frontend moderna construida con React, TypeScript y Vite para gestionar códigos TOTP (Time-based One-Time Password).

## 🚀 Características

- ✅ Autenticación con JWT (Login/Registro)
- ✅ Dashboard con todos los servicios TOTP
- ✅ Códigos OTP que se actualizan automáticamente cada 30 segundos
- ✅ Agregar y eliminar servicios
- ✅ Interfaz moderna con paleta de colores azul Microsoft/Edge
- ✅ Diseño responsive con Tailwind CSS
- ✅ Indicador visual del tiempo restante para cada código

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Bundler ultrarrápido
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **Tailwind CSS** - Estilos

## 📋 Requisitos Previos

- Node.js 18.x o superior
- npm o yarn
- Backend API corriendo en `http://localhost:3000`

## 🔧 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador:
```
http://localhost:5173
```

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Paleta de Colores

- **Primario**: #0078D4 (azul brillante)
- **Secundario**: #005A9E (azul más oscuro)
- **Acento**: #50E6FF (azul claro/cyan)
- **Fondos**: #E6F2FF (azul muy claro)
- **Textos**: #1B1B1B (gris oscuro)

## 🔌 Endpoints de la API

La aplicación consume los siguientes endpoints:

- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Inicio de sesión
- `GET /services` - Listar servicios
- `POST /services` - Crear servicio
- `GET /services/:name/otp` - Obtener código OTP
- `DELETE /services/:name` - Eliminar servicio

## 📱 Funcionalidades

### Autenticación
- Login y registro de usuarios
- Almacenamiento seguro del JWT en localStorage
- Rutas protegidas con autenticación

### Dashboard
- Visualización de todos los servicios TOTP
- Códigos OTP en tarjetas grandes y legibles
- Actualización automática cada 30 segundos
- Indicador visual del tiempo restante (barra de progreso)
- Copiar código al portapapeles con un clic

### Gestión de Servicios
- Agregar nuevos servicios con nombre y secret key
- Eliminar servicios existentes
- Validación de formularios

## 🏗️ Estructura del Proyecto

```
totp-frontend/
├── src/
│   ├── components/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── AddServiceForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔒 Seguridad

- JWT tokens almacenados en localStorage
- Rutas protegidas con validación de autenticación
- Interceptor HTTP para agregar token automáticamente
- Manejo de errores y estados de carga

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
