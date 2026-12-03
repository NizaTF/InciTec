// Clave única con la que guardaremos la sesión en la "libreta" del navegador (localStorage)
const CLAVE_SESION = 'incitec_usuario';

// 1. Función auxiliar para redirigir sin equivocarse de carpeta
function irAPagina(rutaDesdeRaiz) {
  // Comprueba si la URL actual está dentro de la carpeta "/pages/"
  const estoyEnPages = window.location.pathname.includes('/pages/');
  const prefijo = estoyEnPages ? '../' : './';
  window.location.href = prefijo + rutaDesdeRaiz;
}

// 2. Guardar usuario en localStorage y mandarlo a su panel según su rol
function iniciarSesion(nombre, email, rol) {
  const usuario = {
    nombre: nombre,
    email: email,
    rol: rol
  };

  // localStorage solo entiende TEXTO. JSON.stringify convierte el objeto en texto JSON.
  localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));

  // Según el rol, redirigimos a su carpeta correspondiente
  if (rol === 'profesor') irAPagina('pages/profesor.html');
  else if (rol === 'tecnico') irAPagina('pages/tecnico.html');
  else if (rol === 'admin') irAPagina('pages/admin.html');
}

// 3. Leer el usuario actual (si existe)
function obtenerUsuarioActual() {
  const datosTexto = localStorage.getItem(CLAVE_SESION);
  if (!datosTexto) return null; // Si no hay nada guardado, no hay sesión

  // JSON.parse convierte el texto guardado otra vez en un objeto JavaScript usable
  return JSON.parse(datosTexto);
}

// 4. Guardia de seguridad: se ejecuta nada más abrir profesor.html, tecnico.html o admin.html
function protegerPagina(rolesPermitidos) {
  const usuario = obtenerUsuarioActual();

  // Caso A: No ha iniciado sesión -> lo devolvemos al Login (index.html)
  if (!usuario) {
    irAPagina('index.html');
    return null;
  }

  // Caso B: Sí tiene sesión, pero su rol NO está en la lista permitida -> error 403
  if (!rolesPermitidos.includes(usuario.rol)) {
    irAPagina('pages/403.html');
    return null;
  }

  return usuario; // Todo correcto, devolvemos sus datos
}

// 5. Cerrar sesión: borra la libreta y vuelve al Login
function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  irAPagina('index.html');
}