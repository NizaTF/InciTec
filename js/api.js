// Dirección base donde correrá en el futuro el servidor de Matias
const API_BASE_URL = 'http://localhost:3000/api';

// Función genérica para pedir o enviar datos al servidor
async function llamarApi(ruta, metodo = 'GET', datos = null) {
  const configuracion = {
    method: metodo,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  // Si enviamos datos (por ejemplo, crear incidencia en un POST), los pasamos a texto JSON
  if (datos) {
    configuracion.body = JSON.stringify(datos);
  }

  try {
    // fetch() envía la petición por red y "await" espera la respuesta sin congelar la web
    const respuesta = await fetch(API_BASE_URL + ruta, configuracion);

    // Si el servidor responde con error (403, 404, 500...), lanzamos un aviso
    if (!respuesta.ok) {
      throw new Error('Error HTTP: ' + respuesta.status);
    }

    // Convertimos la respuesta JSON del servidor en datos de JavaScript
    return await respuesta.json();
  } catch (error) {
    console.error('Fallo conectando con la API:', error);
    throw error;
  }
}