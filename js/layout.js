// Esta función busca el usuario logueado y rellena la cabecera automáticamente
function pintarCabeceraUsuario() {
  const usuario = obtenerUsuarioActual();
  if (!usuario) return;

  // Buscamos los huecos del HTML por su id
  const elNombre = document.getElementById('user-name');
  const elRol = document.getElementById('user-role');

  if (elNombre) elNombre.textContent = usuario.nombre;
  if (elRol) elRol.textContent = usuario.rol.toUpperCase();
}

// Cuando termine de cargar el HTML, ejecutamos la función
document.addEventListener('DOMContentLoaded', pintarCabeceraUsuario);