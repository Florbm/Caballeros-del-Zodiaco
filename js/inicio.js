// =====================================================
// INICIO: protagonistas, ventana de descripcion y buscador
// =====================================================

const grillaProtagonistas = document.getElementById("protagonistas")
const ventana = document.getElementById("ventana")
const ventanaContenido = document.getElementById("ventanaContenido")
const buscador = document.getElementById("buscador")
const formulario = document.getElementById("formBusqueda")
const listaBuscador = document.getElementById("listaBuscador")

// Ids de los protagonistas (los 5 de bronce + Athena)
const idsProtagonistas = [13, 14, 15, 16, 17, 23]

let todosLosPersonajes = []

// El JSON guarda la imagen como "../img/archivo.jpg"; desde la raiz es "img/archivo.jpg"
function rutaImagen(personaje) {
    return personaje.imagen.replace("../", "")
}

function recortar(texto, largo) {
    return texto.length > largo ? texto.slice(0, largo).trim() + "..." : texto
}

// Muestra la ventana con la descripcion principal del personaje
function abrirVentana(personaje) {
    ventanaContenido.innerHTML = `
        <div class="ventana-imagen">
            <img src="${rutaImagen(personaje)}" alt="${personaje.nombre}">
        </div>
        <h3>DESCRIPCIÓN:</h3>
        <p><strong>Nombre:</strong> ${personaje.nombre}</p>
        <p><strong>Rango:</strong> ${personaje.categoria}</p>
        <p><strong>Saga:</strong> ${personaje.saga}</p>
        <p><strong>Constelación:</strong> ${personaje.constelacion}</p>
        <p><strong>Historia:</strong> ${recortar(personaje.historia, 150)}</p>
        <a class="mas" href="detalle.html?id=${personaje.id}">+ Características</a>
    `

    // reinicia la animacion de apertura
    ventana.classList.remove("animar")
    void ventana.offsetWidth
    ventana.classList.add("animar")

    document.querySelectorAll(".protagonista").forEach(function (boton) {
        boton.classList.toggle("seleccionado", Number(boton.dataset.id) === personaje.id)
    })
}

function cargarProtagonistas() {
    const protagonistas = idsProtagonistas
        .map(id => todosLosPersonajes.find(personaje => personaje.id === id))
        .filter(Boolean)

    grillaProtagonistas.innerHTML = ""

    protagonistas.forEach(function (personaje) {
        grillaProtagonistas.innerHTML += `
            <button class="protagonista" data-id="${personaje.id}" title="${personaje.nombre}">
                <img src="${rutaImagen(personaje)}" alt="${personaje.nombre}">
            </button>
        `
    })

    grillaProtagonistas.querySelectorAll(".protagonista").forEach(function (boton) {
        boton.addEventListener("click", function () {
            const personaje = todosLosPersonajes.find(p => p.id === Number(boton.dataset.id))
            abrirVentana(personaje)

            // en celular la ventana queda abajo: la llevamos a la vista
            if (window.innerWidth < 820) {
                ventana.scrollIntoView({ behavior: "smooth", block: "center" })
            }
        })
    })

    abrirVentana(protagonistas[0])
}

// ---------------- Buscador: lista desplegable por iniciales ----------------

function quitarAcentos(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

function buscarPersonajes(texto) {
    const buscado = quitarAcentos(texto.trim())

    if (buscado === "") {
        return todosLosPersonajes
    }

    // coincide si alguna palabra del nombre empieza con lo escrito
    return todosLosPersonajes.filter(function (personaje) {
        const nombre = quitarAcentos(personaje.nombre)
        return nombre.startsWith(buscado) ||
            nombre.split(/[\s()]+/).some(palabra => palabra.startsWith(buscado))
    })
}

function mostrarLista() {
   const resultados = buscarPersonajes(buscador.value).slice(0, 5)

    if (resultados.length === 0) {
        listaBuscador.innerHTML = `<li><span class="sin-resultados">No se encontraron personajes.</span></li>`
    } else {
        listaBuscador.innerHTML = resultados.map(personaje => `
            <li>
                <a href="detalle.html?id=${personaje.id}">
                    <img src="${rutaImagen(personaje)}" alt="" loading="lazy">
                    ${personaje.nombre}
                </a>
            </li>
        `).join("")
    }

    listaBuscador.classList.add("abierta")
}

function cerrarLista() {
    listaBuscador.classList.remove("abierta")
}

buscador.addEventListener("input", function () {
    if (buscador.value.trim() === "") {
        cerrarLista()
    } else {
        mostrarLista()
    }
})

buscador.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        cerrarLista()
        buscador.blur()
    }
    if (evento.key === "ArrowDown") {
        const primero = listaBuscador.querySelector("a")
        if (primero) {
            evento.preventDefault()
            primero.focus()
        }
    }
})

// Flechas para moverse dentro de la lista
listaBuscador.addEventListener("keydown", function (evento) {
    const enlaces = [...listaBuscador.querySelectorAll("a")]
    const actual = enlaces.indexOf(document.activeElement)

    if (evento.key === "ArrowDown" && actual < enlaces.length - 1) {
        evento.preventDefault()
        enlaces[actual + 1].focus()
    }
    if (evento.key === "ArrowUp") {
        evento.preventDefault()
        actual > 0 ? enlaces[actual - 1].focus() : buscador.focus()
    }
    if (evento.key === "Escape") {
        cerrarLista()
        buscador.focus()
    }
})

// Cerrar la lista al hacer click afuera
document.addEventListener("click", function (evento) {
    if (!evento.target.closest(".buscador")) {
        cerrarLista()
    }
})

// Enter: va al primer resultado
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault()

    const resultados = buscarPersonajes(buscador.value)

    if (buscador.value.trim() !== "" && resultados.length > 0) {
        window.location.href = `detalle.html?id=${resultados[0].id}`
    } else {
        mostrarLista()
        buscador.focus()
    }
})

// ---------------- Carga de datos ----------------

obtenerPersonajes()
    .then(datos => {
        todosLosPersonajes = datos.results
        cargarProtagonistas()
    })
    .catch(() => {
        grillaProtagonistas.innerHTML = `<p>No se pudieron cargar los personajes.</p>`
    })
