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

function agregarTarea() {
    const valor = texto.value.trim();

    if (valor === "") {
        error.textContent = "Escribe una tarea antes de agregar";
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = valor;

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("completar");

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("eliminar");

    li.append(span, botonCompletar, botonEliminar);
    lista.append(li);

    texto.value = "";
    error.textContent = "";
    actualizar();
}

agregar.addEventListener("click", agregarTarea);

texto.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        agregarTarea();
    }
});

lista.addEventListener("click", function (e) {
    const boton = e.target;
    const li = boton.closest("li");

    if (boton.classList.contains("completar")) {
        li.classList.add("hecha");
        boton.disabled = true;
    }

    if (boton.classList.contains("eliminar")) {
        li.remove();
    }

    actualizar();
});

actualizar();