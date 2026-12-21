// Formulario de demostración: no transmite ni almacena datos.
const formulario = document.getElementById("formularioContacto");
const resultado = document.getElementById("resultado");
const consulta = document.getElementById("consulta");
const estado = document.getElementById("estado");

formulario.addEventListener("submit", function (evento) {
    // La validación HTML de required y type="email" ocurre antes de este evento.
    evento.preventDefault();

    const datos = new FormData(formulario);
    consulta.value =
        "Hola, Destino Raíces Ecuador.\n" +
        "Nombre: " + datos.get("nombre") + "\n" +
        "Correo: " + datos.get("correo") + "\n" +
        "Asunto: " + datos.get("asunto") + "\n" +
        "Mensaje: " + datos.get("mensaje");

    resultado.hidden = false;
    estado.textContent = "Consulta preparada. No se ha enviado.";
    consulta.focus();
});

document.getElementById("copiarConsulta").addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(consulta.value);
        estado.textContent = "Mensaje copiado. Puedes compartirlo por el canal de atención elegido.";
    } catch {
        consulta.select();
        estado.textContent = "Selecciona el mensaje y presiona Ctrl + C para copiarlo.";
    }
});

// Activar el botón solo si el script está disponible.
document.getElementById("prepararConsulta").disabled = false;
