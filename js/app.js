const texto = document.querySelector("#texto");
const agregar = document.querySelector("#agregar");
const error = document.querySelector("#error");
const lista = document.querySelector("#lista");
const mensajeVacio = document.querySelector("#mensaje-vacio");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");
const progreso = document.querySelector("#progreso");
const porcentaje = document.querySelector("#porcentaje");


function actualizar() {
    const cantidadTotal = lista.querySelectorAll("li").length;
    const cantidadCompletadas = lista.querySelectorAll("li.hecha").length;
    const cantidadPendientes = cantidadTotal - cantidadCompletadas;

    let numero = 0;
    if (cantidadTotal > 0) {
        numero = Math.round(cantidadCompletadas * 100 / cantidadTotal);
    }

    total.textContent = cantidadTotal;
    completadas.textContent = cantidadCompletadas;
    pendientes.textContent = cantidadPendientes;
    progreso.style.width = numero + "%";
    porcentaje.textContent = numero + " % completado";

    if (cantidadTotal === 0) {
        mensajeVacio.classList.remove("oculto");
    } else {
        mensajeVacio.classList.add("oculto");
    }
}

