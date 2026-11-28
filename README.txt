PRACTICA 2 - MI LISTA DE TAREAS PWA

ESTRUCTURA
- frontend: aplicación que se publica en GitHub Pages.
- backend: API que se despliega en Render u otro servicio compatible con Node.js.

IMPORTANTE
GitHub Pages no ejecuta Node.js. Para demostrar vistas/datos del servidor, despliega la carpeta backend en Render:
1. Sube todo el proyecto a un repositorio GitHub.
2. En Render crea un Web Service conectado al repositorio.
3. Root Directory: backend
4. Build Command: npm install
5. Start Command: npm start
6. Despliega y copia la URL pública que Render te asigne.
7. Abre frontend/app.js y cambia API_BASE por esa URL, por ejemplo:
   const API_BASE = "https://mi-api.onrender.com";
8. Sube el cambio a GitHub. Publica la carpeta frontend en GitHub Pages (Settings > Pages).
   Si el repositorio contiene frontend y backend, configura GitHub Pages para publicar desde la carpeta /frontend si la opción está disponible; si no, usa una rama gh-pages o un repositorio separado para el contenido de frontend.

PRUEBAS
- Splash: al abrir aparece brevemente la pantalla inicial y luego Home.
- Cliente: agrega, marca y elimina tareas; la interfaz se actualiza sin recargar.
- Local: agrega tareas y actualiza la página; deben conservarse.
- Servidor: con API_BASE configurada, el panel de información muestra un mensaje y hora del servidor.
- Remoto: al agregar tarea se envía una copia a POST /api/tasks; GET /api/tasks permite consultar las tareas del servidor.
- Offline: carga primero la aplicación con internet; después activa modo Offline y recarga. Las tareas locales siguen disponibles. La consulta remota no funcionará sin conexión.
- Notificaciones: pulsa Activar notificaciones y concede permiso.
- GPS: pulsa Obtener ubicación y concede permiso. Requiere HTTPS o localhost.

LIMITACIONES DEL EJEMPLO
La API guarda sus tareas en memoria; al reiniciar el servidor se pueden perder. Para una aplicación de producción se recomienda una base de datos. La ubicación se utiliza solo como demostración de acceso al GPS; no se envía ni almacena en el servidor.
