const cita = document.querySelector("#formulario-cita");
const familia = document.querySelector("#formulario-familia");
const perfil = document.querySelector("#perfil");
const orientacion = document.querySelector("#formulario-orientacion");
const servicio = document.querySelector("#servicio");

cita.addEventListener("submit", (evento) => {
    evento.preventDefault();
    document.querySelector("#estado-cita").textContent =
        "Cita confirmada en la demostración. No se generó una reserva real.";
});

perfil.addEventListener("change", () => {
    const citas = {
        "Familiar A": "Martes, 9:00 a. m. — Sede principal.",
        "Familiar B": "Jueves, 4:00 p. m. — Sede principal."
    };
    document.querySelector("#proxima-cita").textContent =
        citas[perfil.value] || "Selecciona un perfil para ver sus citas.";
    document.querySelector("#documentos").textContent = perfil.value
        ? "Documento de identidad y confirmación de la cita, como requisitos de ejemplo."
        : "Selecciona un perfil para ver los requisitos.";
    document.querySelector("#estado-familia").textContent = "";
});

familia.addEventListener("submit", (evento) => {
    evento.preventDefault();
    document.querySelector("#estado-familia").textContent =
        "Solicitud de ejemplo registrada para " + perfil.value + ".";
});

orientacion.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const estado = document.querySelector("#estado-orientacion");
    if (servicio.value === "Ver especialidades") {
        estado.textContent = "Explora el directorio de especialidades de la clínica o solicita orientación humana.";
    } else {
        estado.textContent = "Ve a Mi cita para revisar los horarios de demostración.";
    }
});

document.querySelector("#ayuda").addEventListener("click", () => {
    document.querySelector("#estado-orientacion").textContent =
        "Para recibir orientación personal, acude al canal oficial de atención de la clínica.";
});