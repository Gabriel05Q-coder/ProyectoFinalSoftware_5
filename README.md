# Sistema Comunitario Digital – Distrito de Olá
### Plataforma Web Interactiva Comunitaria y Panel de Gestión Municipal

**Asignatura:** Desarrollo de Software V · FISC · Universidad Tecnológica de Panamá (UTP)  
**Facilitadora:** Celisbeth Martínez | **Grupo:** 6LS121  
**Distrito:** Olá, Provincia de Coclé, República de Panamá  

---

## 🏛 1. Resumen Ejecutivo del Proyecto

El **Sistema Comunitario Digital – Distrito de Olá** (conocido como **Conectados Distrito Olá** / **Comunidad Inteligente**) es una plataforma web integral diseñada para transformar y modernizar la interacción entre las autoridades municipales y los vecinos de los distintos corregimientos de Olá (Olá Cabecera, El Copé, El Palmar, El Picacho, La Pava, Los Higuerones).

El sistema responde a las especificaciones de diseño elaboradas previamente en **Figma** y a todos los criterios del **Proyecto Semestral UTP 2026**, incorporando persistencia en `LocalStorage`, un sistema CMS administrativo, chatbot inteligente por palabras clave, juego educativo interactivo, carrito dinámico de trámites y una interfaz verdaderamente responsiva.

---

## 🎨 2. Identidad Visual y Mapeo Fiel de Diseños Figma

La aplicación respeta rigurosamente la paleta de colores y estilos de las capturas de Figma:

| Color / Token | Código Hexadecimal | Propósito |
| :--- | :--- | :--- |
| **Fondo Principal** | `#FDFBD4` | Fondo crema cálido característico |
| **Verde Principal** | `#527B45` | Botones de acción, enlaces y acentos |
| **Verde Oscuro** | `#254C32` | Títulos principales, navegación y encabezados |
| **Verde Suave** | `#A8BE83` | Insignias, bordes suaves y elementos secundarios |
| **Beige Secundario** | `#F3F0D9` | Tarjetas de soporte y contenedores |
| **Blanco** | `#FFFFFF` | Tarjetas de contenido, formularios y modales |
| **Alerta / Urgente** | `#DC3545` / `#E69526` | Banners de emergencia y estados |

### Mapeo de Pantallas Figma a Componentes de Código

1. **Bienvenida 01** (`src/components/citizen/WelcomeScreen.tsx`):
   - Emblema ilustrado del Distrito de Olá (iglesia, colinas de Los Picachos, sol, parque).
   - Tipografía *"CONECTADOS DISTRITO OLÁ"*.
   - Slogan: *"Accede a noticias locales y reportes comunitarios en un solo lugar. Su voz es el motor de nuestro progreso."*
   - Botón *"Iniciar sesión"* y *"Continuar como invitado"*.

2. **Elegir opción 02** (`src/components/citizen/OptionScreen.tsx`):
   - Título *"Comunidad Inteligente"* y bienvenida al portal ciudadano.
   - Botones *"Iniciar sesión"*, *"Crear cuenta"* y login con Google / Facebook.

3. **Iniciar Sesión 03** (`src/components/citizen/LoginScreen.tsx`):
   - Icono institucional de alcaldía.
   - Campos de correo electrónico y contraseña con visor de contraseña y enlace de recuperación.
   - Botones rápidos de demostración (Vecino Gabriel / Alcaldía).

4. **Inicio 04** (`src/components/citizen/HomeScreen.tsx`):
   - Saludo al vecino (*"Bienvenido(a), Gabriel"*).
   - Banner de alerta comunitaria: *"Reparación de tuberías en la calle principal programada para hoy a las 02:00 PM"*.
   - Tarjeta *"Próxima recolección: Hoy, entre 08:00 PM - 10:00 PM (Residuo Orgánico)"*.
   - Accesos directos en cuadrícula: **Novedades**, **Reuniones**, **Mapa**, **Reportes**.
   - Carrusel de imágenes de Olá y lista de noticias recientes con botón *"VER TODO"*.

5. **Explorar Servicios 05 / Próximas Reuniones** (`src/components/citizen/MeetingsScreen.tsx`):
   - Tarjeta destacada de *"Asamblea General Anual 2026"* con botón de confirmación de asistencia en tiempo real.
   - Comités vecinales y tarjeta de acción *"¿Quieres proponer un tema? Proponer reunión"*.

6. **Pestaña Novedades** (`src/components/citizen/NewsScreen.tsx`):
   - Noticia DESTACADA: *"Inauguración del Nuevo Espacio Verde Inteligente"*.
   - Filtros por categoría (Obras, Servicios, Cultura, Ambiente) y buscador interactivo.
   - Modal con texto completo, comentarios comunitarios y botón de me gusta.

7. **Panel de Servicios** (`src/components/citizen/ServicesScreen.tsx`):
   - Tarjeta de *Recolección de basura* con estado de ruta activa.
   - Avisos de agua potable, alumbrado público, transporte comunitario y trámites municipales.
   - Banner de asistencia *"¿No encuentras lo que buscas? Chat en línea"*.

8. **Pestaña Reporte / Nuevo Reporte** (`src/components/citizen/NewReportScreen.tsx`):
   - Formulario de incidencias: categoría, descripción, geolocalización GPS automática de Olá y subida de fotografías.
   - Generación automática de folio (ej. `#REP-2026-085`) y confirmación.

9. **Recolección de Basura** (`src/components/citizen/WasteCollectionScreen.tsx`):
   - Horario de recolección para mañana 08:30 AM con selector de sectores.
   - Botón *"Recordarme"* y *"Guía de Residuos"* ilustrada.
   - **Ubicación del Camión en Vivo (`[EN RUTA]`):** mapa vectorial con recorrido activo y tiempo de aproximación.
   - Calendario semanal de días de recolección y desglose de todas las rutas del distrito.

10. **Perfil del Ciudadano** (`src/components/citizen/ProfileScreen.tsx`):
    - Avatar verificado, nombre (*Alejandro García*), correo y corregimiento.
    - Menú: *Mis datos*, *Mis reportes*, *Notificaciones*, *Configuración y Accesibilidad*, *Ayuda y Soporte*, *Cerrar sesión*.

11. **Mapa de Reportes - Olá** (`src/components/citizen/ReportMapScreen.tsx`):
    - Mapa vectorial interactivo con pines por categoría (Basura, Calles, Alumbrado, Agua).
    - Buscador de incidencias, controles de zoom (+/-) y tarjetas flotantes de detalle.
    - Filtro inferior idéntico a Figma: *FILTRAR POR: [Basura] [Calles] [Alumbrado] [Todos]*.

---

## ⚙️ 3. Panel de Administración Municipal y CMS (Módulo 5)

El panel administrativo (`src/components/admin/AdminPortal.tsx`) es completamente independiente y cuenta con:

1. **Dashboard General:** Métricas en tiempo real de noticias publicadas, reuniones programadas, reportes recibidos (pendientes, en proceso, resueltos), porcentaje de resolución e historial de actividad reciente.
2. **CMS de Noticias:** Crear, editar, archivar y eliminar noticias, subir imágenes, asignar categorías y marcar noticias destacadas.
3. **Gestión de Reuniones:** Programación de asambleas, fijación de fechas, horas, quórum y cancelación de convocatorias.
4. **Control de Recolección de Basura:** Cambio en tiempo real del estado del camión (`EN RUTA`, `EN BASE`, `EN ESPERA`, `MANTENIMIENTO`), actualización de calle actual y emisión de avisos de servicio.
5. **Gestión de Servicios y Agua:** Publicación y retiro de avisos de interrupción de agua potable y mantenimientos de acueductos.
6. **Gestión y Resolución de Reportes:** Tabla con filtros, inspección de fotos y coordenadas GPS, cambio de estado (*Pendiente ➔ En Proceso ➔ Resuelto*) y adición de notas oficiales de la cuadrilla municipal que el ciudadano consulta de inmediato.
7. **Emisión de Alertas Comunitarias:** Transmisión de alertas que actualizan instantáneamente la cinta amarilla de alerta en el inicio ciudadano.
8. **Padrón de Usuarios:** Consulta de datos registrados y gestión de roles (Ciudadano / Administrador).

---

## 🎓 4. Cumplimiento de Requerimientos UTP (Proyecto Semestral 2026)

| Requisito UTP | Implementación en la Plataforma |
| :--- | :--- |
| **Persistencia LocalStorage** | Datos sincronizados bidireccionalmente: noticias, reuniones, reportes, notas de cuadrilla, avisos, rutas, carrito y configuración de usuario. |
| **Chatbot Interactivo (4.4)** | `ChatbotWidget.tsx` (OláBot) con reconocimiento de palabras clave (*basura, agua, reporte, reunión, trámite, alcalde*), formato de burbujas, sugerencias rápidas y disponible en toda la plataforma. |
| **Juego Educativo (3.6)** | `EducationalGameScreen.tsx`: "Eco-Trivia Olá", con temporizador de 20s, 3 vidas, puntaje acumulativo, retroalimentación pedagógica inmediata y opción de reiniciar. |
| **Carrito Dinámico de Trámites (3.3)** | `CartDrawer.tsx` y `ProceduresModal.tsx`: agregar trámites (Paz y salvo, permisos), modificación de cantidades, cálculo de subtotal y total, y confirmación simulada con número de folio e impresión de recibo. |
| **Página Sobre Nosotros (3.4)** | `AboutUsScreen.tsx`: Descripción, Misión, Visión, Objetivos, Integrantes y Beneficios construida con **CSS Grid Layout** y tarjetas responsivas. |
| **Formulario de Contacto (3.5)** | `ContactScreen.tsx`: Formulario validado con Box Model, validación de correo por expresión regular, manejo de eventos y mensajes de confirmación. |
| **Slider Automático de Imágenes (3.1)** | `ImageSlider.tsx`: Slider con autoplay en JavaScript, controles de pausa/reproducción, navegación por flechas e indicadores circulares. |
| **Modal de Bienvenida (3.1)** | `WelcomeModal.tsx`: Ventana modal informativa con opción *"No volver a mostrar"*. |
| **Funcionalidades Adicionales (4.5)** | **Buscador global**, **Filtros por categoría**, **Sistema de reseñas con estrellas**, **Acordeón de Preguntas Frecuentes (FAQ)** y **Mapa Interactivo**. |
| **Accesibilidad Inclusiva** | Modo de texto grande para adultos mayores y modo de alto contraste en el panel de configuración. |
| **Simulador Figma** | Botón para alternar entre la vista de prototipo en marco de smartphone compacto y la vista responsiva de escritorio. |

---

## 🚀 5. Instrucciones de Instalación y Ejecución

### Requisitos Previos
- **Node.js** v18 o superior (v24.x recomendado)
- **NPM** v9 o superior

### Pasos de Instalación

1. Clonar o abrir el directorio del proyecto:
   ```bash
   cd ProyectoFinalSoftware5
   ```

2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
   Abre tu navegador en `http://localhost:3000`.

4. Construir para producción:
   ```bash
   npm run build
   ```

5. Probar la versión compilada en producción:
   ```bash
   npm run preview
   ```

---

## 🔑 6. Accesos de Demostración Rápida

- **Perfil Ciudadano Preconfigurado:**
  - **Nombre:** Gabriel Alejandro García Morales
  - **Correo:** `alejandro.garcia@comunidad.gob.pa`
  - **Corregimiento:** Olá Centro (Cabecera)

- **Perfil Administrador Municipal (Alcaldía):**
  - **Nombre:** Licda. María Elena Castillero
  - **Correo:** `admin@ola.gob.pa`
  - **Contraseña:** `admin123`
  - *(También accesible en cualquier momento haciendo clic en el botón superior **"Panel Alcaldía"**).*

---

© 2026 Sistema Comunitario Digital – Distrito de Olá. Desarrollado con React, TypeScript y Tailwind CSS para la Universidad Tecnológica de Panamá.
