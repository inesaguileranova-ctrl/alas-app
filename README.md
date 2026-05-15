# ALAS - Acompañamiento, Lazos, Acción, Sentido

**Aplicación de autocuidado para cuidadores de personas con discapacidad**

Creada por **Inés Aguilera Vega** | Iquique, Chile

---

## 🚀 Inicio Rápido

### Requisitos
- Node.js v24+ ([descargar aquí](https://nodejs.org))
- npm (incluido con Node.js)
- Git (para clonar el repositorio)

### Instalación Local

```bash
# 1. Clona el repositorio
git clone https://github.com/inesaguilera/alas-app.git
cd alas-app

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

El navegador abrirá automáticamente en `http://localhost:5173/`

### Build para Producción

```bash
npm run build
```

---

## 📦 Estructura del Proyecto

```
alas-app/
├── src/
│   ├── components/         # Componentes React
│   │   ├── Onboarding.jsx  # Flujo de registro
│   │   ├── Dashboard.jsx   # Panel principal
│   │   ├── ProfileCard.jsx # Perfil de usuario
│   │   └── Footer.jsx      # Pie de página
│   ├── utils/
│   │   └── localStorage.js # Almacenamiento local
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── index.html             # HTML principal
├── vite.config.js         # Configuración Vite
├── netlify.toml           # Configuración Netlify
├── package.json           # Dependencias
└── README.md              # Este archivo
```

---

## ✨ Características

- ✅ **Flujo de Onboarding** — Registro en 4 pasos
- ✅ **Dashboard** — 60 actividades en 3 categorías
- ✅ **Mi Perfil** — Gestión de información personal
- ✅ **Almacenamiento Local** — Datos en el navegador
- ✅ **Responsive** — Funciona en móvil, tablet y desktop
- ✅ **Sin Backend** — App completamente independiente

---

## 🎨 Tecnología

- **React 18** — Interfaz
- **Vite 5** — Bundler
- **Lucide React** — Iconos
- **CSS Vanilla** — Estilos
- **localStorage** — Persistencia

---

## 🌈 Paletas de Color

- Verde Calma (#1B5E20)
- Azul Sereno (#0D47A1)
- Lavanda Relajante (#512DA8)
- Arena (#8D6E63)

---

## 🚀 Deploy en Netlify

### Opción 1: Automático (Recomendado)

1. Sube el repositorio a GitHub
2. Ve a [netlify.com](https://netlify.com)
3. Click en "New site from Git"
4. Conecta tu repositorio GitHub
5. Netlify hará el build automáticamente

La URL será: `https://alas-byinesaguilera.netlify.app`

### Opción 2: Deploy Manual

```bash
npm run build
# Sube la carpeta 'dist' a Netlify (drag & drop)
```

---

## 📝 Variables de Entorno

No se requieren variables de entorno. La app funciona completamente sin backend.

---

## 🔐 Privacidad

Todos los datos se guardan **localmente en el navegador** usando `localStorage`. No se envía información a servidores externos.

---

## 📧 Contacto

**Inés Aguilera Vega**
- Ubicación: Iquique, Chile
- Especialidad: Mama · Gestora de inclusión e innovación

---

## 📋 Licencia

Propiedad de Inés Aguilera Vega — Todos los derechos reservados.

---

**Versión 1.0.0** — Mayo 2024
