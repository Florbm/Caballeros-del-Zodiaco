const contenedor = document.getElementById("personajes")
const buscador = document.getElementById("buscador")
const formulario = document.getElementById("formBusqueda")
const etiquetaFiltro = document.getElementById("etiquetaFiltro")

// Categoria que llega por la URL (ej: personajes.html?categoria=oro)
const parametros = new URLSearchParams(window.location.search)
const categoriaBuscada = (parametros.get("categoria") || "").toLowerCase()

const nombresCategorias = {
  oro: "Caballeros de Oro",
  plata: "Caballeros de Plata",
  bronce: "Caballeros de Bronce",
  otros: "Otros"
}
const contadorResultados = document.getElementById("contadorResultados")

// Devuelve true si el personaje pertenece a la categoria pedida
function esDeCategoria(personaje, categoria) {
  if (categoria === "") return true

  const cat = personaje.categoria.toLowerCase()

  if (categoria === "otros") {
    return cat !== "oro" && cat !== "plata" && cat !== "bronce"
  }
  return cat === categoria
}

// Funcion mostrar personajes

function cargarPersonaje(url, nombreBuscado = "") {
  obtenerPersonajes()

    .then((datos) => {

     contenedor.innerHTML = ""

     // funcion de filtro (por nombre y por categoria)
     const personajes = datos.results.filter(function (personaje) {
            return personaje.nombre
                .toLowerCase()
                .includes(nombreBuscado.trim().toLowerCase()) &&
                esDeCategoria(personaje, categoriaBuscada)
     })
     contadorResultados.textContent =
    `Mostrando ${personajes.length} de ${datos.results.length} personajes`

     if(personajes.length == 0){
        contenedor.innerHTML = `<p> No se encontraron personajes. </p>`
        return
     }

    personajes.forEach(function (personaje, indice) {

        // el JSON guarda "../img/archivo.jpg"; desde esta pagina es "img/archivo.jpg"
        const imagen = personaje.imagen.replace("../", "")

        contenedor.innerHTML += `
            <a href="detalle.html?id=${personaje.id}" class="personaje" style="animation-delay:${indice * 0.04}s">
                <img src="${imagen}" alt="${personaje.nombre}" loading="lazy">
                <h2>${personaje.nombre}</h2>
            </a>
        `})
    })
}

if (nombresCategorias[categoriaBuscada]) {
  etiquetaFiltro.textContent = `Mostrando: ${nombresCategorias[categoriaBuscada]}`
}

cargarPersonaje("data/people.json")


//Escuchar submit

formulario.addEventListener("submit", function(evento){
    evento.preventDefault()

    const nombre = buscador.value

    cargarPersonaje("data/people.json", nombre)

})
