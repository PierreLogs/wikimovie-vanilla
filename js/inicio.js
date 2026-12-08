// inicio.js · Interacciones de la página Inicio

// ============================================================
// CARRUSEL DE ESTRENOS
// ============================================================

// Arreglo con las imágenes del carrusel, en el orden en que se muestran
// Las rutas se escriben desde index.html, que es la página que carga este archivo
var imagenes = [
  "assets/images/carrusel-godzilla-minus-zero.jpg",
  "assets/images/carrusel-the-odyssey.jpg",
  "assets/images/carrusel-other-mommy.jpg",
  "assets/images/carrusel-the-rings-of-power.jpg"
];

// Posición de la imagen que se ve ahora. Los arreglos empiezan en 0.
var indice = 0;

// Botón "Siguiente": avanza una posición
function siguiente() {
  indice = indice + 1;
  // Si se pasó de la última imagen, vuelve a la primera
  if (indice == imagenes.length) {
    indice = 0;
  }
  mostrarImagen();
}

// Botón "Anterior": retrocede una posición
function anterior() {
  indice = indice - 1;
  // Si retrocedió antes de la primera, salta a la última
  if (indice < 0) {
    indice = imagenes.length - 1;
  }
  mostrarImagen();
}

// Dibuja en la página la imagen que indica "indice" y marca su punto
function mostrarImagen() {
  // Cambiar la imagen
  document.getElementById("imagenCarrusel").src = imagenes[indice];

  // Marcar el punto de la imagen actual y desmarcar los demás
  var puntos = document.querySelectorAll(".punto");
  for (var i = 0; i < puntos.length; i++) {
    if (i == indice) {
      puntos[i].className = "punto activo";
    } else {
      puntos[i].className = "punto";
    }
  }
}
