// ------------------------ validar fecha nacimiento ----------------------

document.addEventListener('DOMContentLoaded', function() {
  const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  if (window.bootstrap && tooltipElements.length > 0) {
    tooltipElements.forEach(function(element) {
      new bootstrap.Tooltip(element);
    });
  }

  const enlaceRecuperarContrasena = document.getElementById('recuperarContrasena');
  const enlaceVolver = document.getElementById('volverIniciarSesion');
  const formularioIniciarSesion = document.getElementById('formulario-iniciarSesion');
  const formularioRecuperarContrasena = document.getElementById('formulario-recuperarContrasena');

  if (enlaceRecuperarContrasena && formularioIniciarSesion && formularioRecuperarContrasena) {
    enlaceRecuperarContrasena.addEventListener('click', function(event) {
      event.preventDefault();
      formularioIniciarSesion.classList.add('d-none');
      formularioRecuperarContrasena.classList.remove('d-none');
    });
  }

  if (enlaceVolver && formularioIniciarSesion && formularioRecuperarContrasena) {
    enlaceVolver.addEventListener('click', function(event) {
      event.preventDefault();
      formularioIniciarSesion.classList.remove('d-none');
      formularioRecuperarContrasena.classList.add('d-none');
    });
  }

  const videoPlayer = document.getElementById('videoBanner');
  if (videoPlayer) {
    function restartVideo() {
      videoPlayer.currentTime = 0;
      videoPlayer.play();
    }

    videoPlayer.play();
    setInterval(restartVideo, 10000);
  }
});

function validarFormulario() {
  const fechaNacimientoInput = document.getElementById('fechaNacimiento');
  if (!fechaNacimientoInput || !fechaNacimientoInput.value) {
    return false;
  }

  const fechaNacimiento = new Date(fechaNacimientoInput.value);
  const fechaActual = new Date();

  let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
  const mesActual = fechaActual.getMonth();
  const diaActual = fechaActual.getDate();
  const mesNacimiento = fechaNacimiento.getMonth();
  const diaNacimiento = fechaNacimiento.getDate();

  if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
    edad--;
  }

  if (fechaNacimiento > fechaActual || edad < 18) {
    if (window.bootstrap && fechaNacimientoInput) {
      const tooltip = bootstrap.Tooltip.getOrCreateInstance(fechaNacimientoInput);
      tooltip.show();
    }
    return false;
  }

  return true;
}

