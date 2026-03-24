# Red Social (Plantilla W3.CSS en React)

Este proyecto es una refactorización de la clásica **Plantilla de Red Social de W3.CSS** convertida a una aplicación moderna utilizando **React** y **Vite**.

El objetivo principal de este proyecto ha sido separar el extenso código HTML original en **Componentes Funcionales de React** reutilizables y modulares. Las interacciones nativas con JavaScript clásico (manipulación directa del DOM) se adaptaron para usar el estado nativo de React (`useState`).

## 🛠️ Tecnologías Usadas
- **React 19** (Functional Components y Hooks)
- **Vite** (Empaquetador y entorno de desarrollo rápido)
- **W3.CSS** (Framework CSS)
- **FontAwesome** (Iconos)

## 📁 Estructura del Proyecto
El diseño original de la plantilla se dividió en múltiples piezas, que ahora viven ordenadas en la carpeta `src/components`:

- **Navegación:** `Navbar.jsx`
- **Columna Izquierda:** `Profile.jsx`, `Accordion.jsx`, `Interests.jsx`, `AlertBox.jsx`
- **Columna Central (Feed):** `PostForm.jsx`, `Post.jsx` (Componente reutilizable alimentado por datos)
- **Columna Derecha:** `UpcomingEvents.jsx`, `FriendRequest.jsx`, `Ads.jsx`, `BugReport.jsx`
- **Pie de página:** `Footer.jsx`

Y finalmente, todos se ensamblan en la cuadrícula principal dentro de `src/App.jsx`.

## 🚀 Cómo ejecutarlo localmente

1. Clona el repositorio o abre la carpeta del proyecto.
2. Instala las dependencias (si no lo has hecho):
   ```bash
   npm install
   ```
3. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## 📝 Notas de desarrollo
Todo el CSS y la fuente principal se encuentran enlazados directamente desde `index.html` garantizando un estilo exacto al diseño original sin crear conflictos con los estilos globales de Vite.
