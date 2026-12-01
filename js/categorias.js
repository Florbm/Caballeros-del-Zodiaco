// Cuenta cuantos personajes hay en cada categoria y lo muestra en cada tarjeta

obtenerPersonajes()
    .then(datos => {
        const conteo = { oro: 0, plata: 0, bronce: 0, otros: 0 }

        datos.results.forEach(function (personaje) {
            const cat = personaje.categoria.toLowerCase()

            if (conteo[cat] !== undefined && cat !== "otros") {
                conteo[cat]++
            } else {
                conteo.otros++
            }
        })

        document.querySelectorAll(".cantidad").forEach(function (etiqueta) {
            const total = conteo[etiqueta.dataset.categoria]
            etiqueta.textContent = `${total} ${total === 1 ? "personaje" : "personajes"}`
        })
    })
