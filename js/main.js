// main.js · Código común a todas las páginas.
// Cada página tiene además su propio archivo (por ejemplo js/inicio.js).

// ============================================================
// BOTÓN "MODO OSCURO / CLARO" (está en la cabecera de todas las páginas)
// ============================================================

// Guarda en qué modo estamos. La página empieza en modo oscuro.
var modoClaro = false;

// Se ejecuta cada vez que se hace clic en el botón (ver onclick en el HTML)
function cambiarModo() {
  // 1. Buscar el botón
  var boton = document.getElementById("botonModo");

  // 2. Cambiar la página según el modo actual
  if (modoClaro == false) {
    // Estaba oscuro: pasamos a claro.
    // La clase "claro" cambia los colores en css/style.css
    document.body.className = "claro";
    boton.innerHTML = "Modo oscuro";
    modoClaro = true;
  } else {
    // Estaba claro: quitamos la clase y vuelven los colores de siempre
    document.body.className = "";
    boton.innerHTML = "Modo oscuro / claro";
    modoClaro = false;
  }
}
