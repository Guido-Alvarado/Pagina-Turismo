# web1

## Estructura:
 - content.json -> archivo con todo el texto, La idea es usarlo a futuro para traducir texto a los idiomas que quieras... 
 - dinamic.js   -> tiene toda la logica  que arma la pagina
 - index.html   -> Estructura del html
 - styles.css   -> Se encarga de todo el maquillaje de la pagina.a


 ### IA que podes usar:
 - https://chat.deepseek.com/
 - https://gemini.google.com/
 - https://chatgpt.com/
 - y configurar y usar aca mismo en VSCode la IA que viene incorporada.

 ### Mejoras:

 - Te agrege una parte de gestion de imagenes.. no la probe...
 - A eso hay que ponerle clave obviamente.

---

# Pagina-Turismo
Página web de alquiler vacacional en Salta Capital

## 🏠 Descripción
Sitio web profesional para alquiler vacacional ubicado en el centro de Salta Capital. Incluye galería multimedia, sistema de reservas, información turística y panel de administración.

## ✨ Características
- 🖼️ Galería dinámica de fotos y videos
- 📅 Sistema de reservas con calendario interactivo
- 🌍 Soporte multiidioma (Español, English, Français)
- 🗺️ Información turística de la región
- ⚙️ Panel de administración para gestionar contenido
- 💳 Integración con servicios de pago (simulada)
- 📱 Diseño responsive

## 🛠️ Tecnologías
- HTML5
- CSS3
- JavaScript (Vanilla)
- Node.js (servidor de desarrollo)

## 📦 Instalación y Uso

### Requisitos
- Node.js instalado en tu sistema

### Pasos
1. Clona el repositorio:
```bash
git clone https://github.com/Guido-Alvarado/Pagina-Turismo.git
cd Pagina-Turismo
```

2. Inicia el servidor de desarrollo:
```bash
node server.js
```

3. Abre tu navegador en: `http://localhost:3000`

## 📁 Archivos del Proyecto
- `index.html` - Página principal
- `styles.css` - Estilos CSS
- `dynamic.js` - Lógica JavaScript
- `content_es.json` - Contenido en español
- `content_fr.json` - Contenido en francés
- `server.js` - Servidor de desarrollo local (necesario para evitar errores CORS)
- `.gitignore` - Archivos ignorados por Git
- `README.md` - Este archivo

## 🎯 Funcionalidades

### Para Visitantes
- ✅ Visualizar galería de imágenes y videos del alojamiento
- ✅ Calcular precio de estadía según fechas seleccionadas
- ✅ Ver información turística de Salta y alrededores
- ✅ Conocer al anfitrión y leer reseñas
- ✅ Cambiar idioma de la interfaz

### Para Administradores
- ✅ Agregar/eliminar imágenes y videos de la galería
- ✅ Gestionar contenido multimedia
- ✅ Administrar fechas bloqueadas

## 🌐 Idiomas Disponibles
- 🇦🇷 Español
- 🇺🇸 English
- 🇫🇷 Français

## 📝 Notas Importantes
- **Servidor de desarrollo**: El archivo `server.js` es necesario para evitar problemas de CORS al cargar archivos JSON localmente
- **No abrir directamente**: No abras `index.html` directamente desde el explorador de archivos (file:///)
- **Usar servidor local**: Siempre ejecuta `node server.js` y accede desde `http://localhost:3000`
- Para producción, se recomienda usar un hosting web como GitHub Pages, Netlify o Vercel

## 🚀 Comandos Git Útiles
```bash
# Ver estado de cambios
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "descripción de cambios"

# Subir a GitHub
git push

# Ver historial
git log --oneline
```

## 📄 Licencia
© 2025 Salta Centro Alquiler Vacacional | Diseño por Martín

---

**Desarrollado con ❤️ en Salta, Argentina**