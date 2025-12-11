// frontend/assets/js/layout_loader.js

/**
 * Carga sidebar y navbar del layout admin.
 * Usamos rutas ABSOLUTAS desde la raíz del servidor estático (frontend/).
 * Los componentes están en /components, no en /assets/components.
 */

const SIDEBAR_PATH = "/components/sidebar_admin.html";
const NAVBAR_PATH  = "/components/navbar_admin.html";

/**
 * Inyecta el HTML de una ruta en un contenedor
 */
function cargarComponente(ruta, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  fetch(ruta)
    .then((res) => {
      if (!res.ok) {
        console.error(
          `[layout_loader] No se pudo cargar ${ruta} -> ${res.status}`
        );
        return "";
      }
      return res.text();
    })
    .then((html) => {
      if (html) contenedor.innerHTML = html;
    })
    .catch((err) => {
      console.error("[layout_loader] Error al cargar componente:", ruta, err);
    });
}

// Ejecutar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  cargarComponente(SIDEBAR_PATH, "sidebar-container");
  cargarComponente(NAVBAR_PATH, "navbar-container");
});

