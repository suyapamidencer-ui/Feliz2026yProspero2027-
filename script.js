/* =====================================
   ELEMENTOS DE LA PÁGINA
===================================== */

const inicio = document.getElementById("inicio");

const tarjeta = document.getElementById("tarjeta");

const sobre = document.getElementById("sobre");

const btnAbrir = document.getElementById("btnAbrir");

const btnAnterior = document.getElementById("btnAnterior");

const btnSiguiente = document.getElementById("btnSiguiente");

const btnRepetir = document.getElementById("btnRepetir");

const mensajes = Array.from(
    document.querySelectorAll(".mensaje")
);

const puntos = Array.from(
    document.querySelectorAll(".punto")
);


/* =====================================
   CONFIGURACIÓN
===================================== */

let mensajeActual = 0;

let enTransicion = false;

let temporizadorApertura = null;

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =====================================
   MOSTRAR UN MENSAJE
===================================== */

function mostrarMensaje(indice) {

    // Evitar índices fuera del rango permitido.

    if (
        indice < 0 ||
        indice >= mensajes.length
    ) {
        return;
    }

    mensajeActual = indice;

    // Mostrar únicamente el mensaje seleccionado.

    mensajes.forEach((mensaje, posicion) => {

        const activo = posicion === mensajeActual;

        mensaje.classList.toggle(
            "activo",
            activo
        );

        mensaje.setAttribute(
            "aria-hidden",
            String(!activo)
        );

        // Volver al inicio del texto al cambiar.

        if (activo) {
            mensaje.scrollTop = 0;
        }

    });


    // Actualizar los indicadores.

    puntos.forEach((punto, posicion) => {

        punto.classList.toggle(
            "activo",
            posicion === mensajeActual
        );

    });


    // Habilitar o deshabilitar el botón anterior.

    btnAnterior.disabled = mensajeActual === 0;


    // Cambiar el texto del botón final.

    if (mensajeActual === mensajes.length - 1) {

        btnSiguiente.textContent = "❤️ Finalizar";

    } else {

        btnSiguiente.textContent = "Siguiente →";

    }

}


/* =====================================
   ABRIR LA SORPRESA
===================================== */

function abrirSorpresa() {

    // Evitar aperturas simultáneas.

    if (enTransicion) {
        return;
    }

    enTransicion = true;

    btnAbrir.disabled = true;


    // Activar la animación del sobre.

    sobre.classList.add("abierto");


    // Respetar la preferencia de movimiento reducido.

    const tiempoEspera = movimientoReducido.matches
        ? 0
        : 900;


    temporizadorApertura = setTimeout(() => {

        // Ocultar la pantalla inicial.

        inicio.classList.add("oculto");

        inicio.setAttribute(
            "aria-hidden",
            "true"
        );


        // Mostrar la tarjeta.

        tarjeta.classList.remove("oculto");

        tarjeta.setAttribute(
            "aria-hidden",
            "false"
        );


        // Reiniciar la animación de entrada.

        tarjeta.classList.remove("visible");

        void tarjeta.offsetWidth;

        tarjeta.classList.add("visible");


        // Mostrar el primer mensaje.

        mostrarMensaje(0);


        // Finalizar la transición.

        enTransicion = false;


        // Llevar el foco al control de navegación.

        btnSiguiente.focus({
            preventScroll: true
        });

    }, tiempoEspera);

}


/* =====================================
   SIGUIENTE MENSAJE
===================================== */

function siguienteMensaje() {

    if (mensajeActual < mensajes.length - 1) {

        mostrarMensaje(mensajeActual + 1);

    } else {

        // Al finalizar, se mantiene visible
        // el mensaje con la firma de Suyapa.

        btnRepetir.focus({
            preventScroll: true
        });

    }

}


/* =====================================
   MENSAJE ANTERIOR
===================================== */

function anteriorMensaje() {

    if (mensajeActual > 0) {

        mostrarMensaje(mensajeActual - 1);

    }

}


/* =====================================
   REPETIR LA SORPRESA
===================================== */

function repetirSorpresa() {

    // Cancelar una apertura pendiente.

    clearTimeout(temporizadorApertura);


    // Ocultar la tarjeta.

    tarjeta.classList.remove("visible");

    tarjeta.classList.add("oculto");

    tarjeta.setAttribute(
        "aria-hidden",
        "true"
    );


    // Mostrar nuevamente la pantalla inicial.

    inicio.classList.remove("oculto");

    inicio.setAttribute(
        "aria-hidden",
        "false"
    );


    // Cerrar el sobre.

    sobre.classList.remove("abierto");


    // Restaurar los controles.

    btnAbrir.disabled = false;

    enTransicion = false;

    mostrarMensaje(0);


    // Devolver el foco al botón inicial.

    btnAbrir.focus({
        preventScroll: true
    });

}


/* =====================================
   EVENTOS DE LOS BOTONES
===================================== */

// Abrir la sorpresa.

btnAbrir.addEventListener(
    "click",
    abrirSorpresa
);


// Avanzar al siguiente mensaje.

btnSiguiente.addEventListener(
    "click",
    siguienteMensaje
);


// Regresar al mensaje anterior.

btnAnterior.addEventListener(
    "click",
    anteriorMensaje
);


// Volver al inicio sin recargar la página.

btnRepetir.addEventListener(
    "click",
    repetirSorpresa
);


/* =====================================
   NAVEGACIÓN CON TECLADO
===================================== */

document.addEventListener("keydown", (evento) => {

    // La navegación con flechas solo funciona
    // cuando la tarjeta está visible.

    if (tarjeta.classList.contains("oculto")) {
        return;
    }

    if (evento.key === "ArrowRight") {

        siguienteMensaje();

    }

    if (evento.key === "ArrowLeft") {

        anteriorMensaje();

    }

});


/* =====================================
   INICIALIZACIÓN
===================================== */

// Mostrar el primer mensaje al iniciar.

mostrarMensaje(0);

console.log(
    "Tarjeta de agradecimiento de Recursos Humanos lista."
);