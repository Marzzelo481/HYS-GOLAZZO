const formContacto = document.getElementById("form-contacto");

formContacto.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.getElementById("input-nombre").value.trim();
  const email = document.getElementById("input-email").value.trim();
  const mensaje = document.getElementById("input-mensaje").value.trim();

  if (!nombre || !email || !mensaje) {
    alert("Por favor, complete todos los campos antes de enviar.");
    return;
  }

  alert("¡Gracias " + nombre + "! Tu mensaje fue enviado correctamente.");
  formContacto.reset();
});

const formReserva = document.getElementById("form-reserva");

formReserva.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.getElementById("reserva-nombre").value.trim();
  const telefono = document.getElementById("reserva-telefono").value.trim();
  const fecha = document.getElementById("reserva-fecha").value;
  const hora = document.getElementById("reserva-hora").value;
  const duracion = document.getElementById("reserva-duracion").value;

  if (!nombre || !telefono || !fecha || !hora || !duracion) {
    alert("Por favor, complete todos los campos de la reserva.");
    return;
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fechaReserva = new Date(fecha + "T00:00:00");

  if (fechaReserva < hoy) {
    alert("La fecha de la reserva no puede ser anterior a hoy.");
    return;
  }

  alert("Reserva exitosa");
  formReserva.reset();
});
