const contenedor = document.getElementById("detalle")
const botonAnterior = document.getElementById("anterior")
const botonSiguiente = document.getElementById("siguiente")

// Obtener parametros de la URL
const parametros = new URLSearchParams(window.location.search)

// Obtener el id (si se entra desde el menu "DETALLES" sin id, se muestra el primero)
const id = parametros.get("id") || 1

// Arma la lista de tecnicas a partir del texto separado por comas
function listaTecnicas(texto) {
    return texto
        .replace(/\.$/, "")
        .split(/,(?![^(]*\))/)
        .map(tecnica => `• ${tecnica.trim()}`)
        .join("<br>")
}

function tipoArmadura(categoria) {
    const cat = categoria.toLowerCase()
    if (cat === "oro" || cat === "plata" || cat === "bronce") {
        return `Armadura de ${categoria}`
    }
    return categoria
}

// consultar el personaje

obtenerPersonajes()

    .then(datos => {
        // busca el personaje por id

        const lista = datos.results
        const posicion = lista.findIndex(personaje => personaje.id === Number(id))
        const personaje = lista[posicion]

        if (!personaje) {
            contenedor.innerHTML = `<p class="historia">No se encontró el personaje.</p>`
            return
        }

        document.title = `${personaje.nombre} - Los Caballeros del Zodiaco`

        // el JSON guarda "../img/archivo.jpg"; desde esta pagina es "img/archivo.jpg"
        const imagen = personaje.imagen.replace("../", "")

        contenedor.innerHTML = `
             <div class="detalle-personaje">

                <!-- Columna izquierda -->
                <div class="detalle-columna izquierda">
                    <details>
                        <summary>Armaduras</summary>
                        <p>${tipoArmadura(personaje.categoria)}<br>${personaje.constelacion}</p>
                    </details>
                    <details>
                        <summary>Técnicas</summary>
                        <p>${listaTecnicas(personaje.tecnicas)}</p>
                    </details>
                    <details>
                        <summary>Constelación</summary>
                        <p>${personaje.constelacion}</p>
                    </details>
                    <details>
                        <summary>Nacimiento</summary>
                        <p>Año ${personaje.año_de_nacimiento}</p>
                    </details>
                </div>

                <!-- Marco central -->
                <div class="marco">
                    <svg class="esquina si"><use href="#flor"/></svg>
                    <svg class="esquina sd"><use href="#flor"/></svg>
                    <svg class="esquina ii"><use href="#flor"/></svg>
                    <svg class="esquina id"><use href="#flor"/></svg>

                    <div class="marco-imagen">
                        <img src="${imagen}" alt="${personaje.nombre}">
                    </div>
                    <h2 class="nombre-personaje">${personaje.nombre}</h2>
                </div>

                <!-- Columna derecha -->
                <div class="detalle-columna">
                    <div class="dato"><span>Arcos en los que aparece</span><small>${personaje.saga}</small></div>
                    <div class="dato"><span>Origen: ${personaje.origen}</span></div>
                    <div class="dato"><span>Edad: ${personaje.edad}</span></div>
                    <div class="dato">Género : ${personaje.genero}</div>
                </div>
            </div>

            <p class="historia">
                <strong>Breve historia del personaje y su desarrollo dentro de la Saga.</strong>
                ${personaje.historia}
            </p>
       `

        // Botones anterior / siguiente (dan la vuelta al llegar al final)
        const anterior = lista[(posicion - 1 + lista.length) % lista.length]
        const siguiente = lista[(posicion + 1) % lista.length]

        botonAnterior.href = `detalle.html?id=${anterior.id}`
        botonSiguiente.href = `detalle.html?id=${siguiente.id}`
        botonAnterior.title = anterior.nombre
        botonSiguiente.title = siguiente.nombre
    })
