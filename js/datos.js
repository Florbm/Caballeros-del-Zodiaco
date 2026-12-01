// =====================================================
// DATOS DE LOS PERSONAJES
// -----------------------------------------------------
// obtenerPersonajes() intenta leer data/people.json con fetch.
// Si la pagina se abre con doble click (file://), el navegador bloquea
// ese fetch por seguridad; en ese caso se usa la copia de abajo.
// IMPORTANTE: si se modifica data/people.json, actualizar tambien esta copia.
// =====================================================

function obtenerPersonajes() {
    return fetch("data/people.json")
        .then(respuesta => {
            if (!respuesta.ok) throw new Error("No se pudo leer el JSON")
            return respuesta.json()
        })
        .catch(() => DATOS_PERSONAJES)
}

const DATOS_PERSONAJES = {
  "results": [
    {
      "id": 1,
      "nombre": "Mu de Aries",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Aries (El Carnero)",
      "origen": "Tibet",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "Protector de la primera casa del zodiaco y el único capaz de reparar las armaduras dañadas en el siglo XX. Discípulo de Shion de Aries, ayudó a los Caballeros de Bronce a descubrir el verdadero poder del séptimo sentido.",
      "tecnicas": "Starlight Extinction (Extinción Estelar), Stardust Revolution (Revolución de Polvo Estelar), Crystal Wall (Muro de Cristal).",
      "imagen": "../img/MudeAries.jpg"
    },
    {
      "id": 2,
      "nombre": "Aldebarán de Tauro",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Tauro (El Toro)",
      "origen": "Brasil",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "Un guerrero colosal de gran honor y nobleza que custodia la segunda casa. Demuestra un gran respeto por Seiya de Pegaso tras comprender la verdadera justicia de Athena.",
      "tecnicas": "Great Horn (Gran Cuerno).",
      "imagen": "../img/AldebarandeTauro.jpg"
    },
    {
      "id": 3,
      "nombre": "Saga de Géminis",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Géminis (Los Hermanos)",
      "origen": "Grecia",
      "año_de_nacimiento": "1958",
      "edad": "28 años",
      "genero": "Masculino",
      "historia": "Poseedor de una dualidad extrema entre el bien y el mal. Su lado oscuro usurpó el trono del Patriarca y manipuló el Santuario durante años hasta ser redimido por el escudo de Athena.",
      "tecnicas": "Galaxian Explosion (Explosión de Galaxias), Another Dimension (Otra Dimensión), Genrō Ken (Puño Satánico Imperial).",
      "imagen": "../img/SagadeGeminis.jpg"
    },
    {
      "id": 4,
      "nombre": "Máscara de Muerte de Cáncer (Deathmask)",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Cáncer (El Cangrejo)",
      "origen": "Italia",
      "año_de_nacimiento": "1963",
      "edad": "23 años",
      "genero": "Masculino",
      "historia": "Un caballero cruel que cree que la justicia la define el más fuerte. Cubre las paredes de su templo con los rostros de sus víctimas, hasta que su armadura lo abandona por su vileza.",
      "tecnicas": "Seki Shiki Meikai Ha (Ondas Infernales de Aries / Cáncer).",
      "imagen": "../img/DeathmaskdeCancer.jpg"
    },
    {
      "id": 5,
      "nombre": "Aioria de Leo",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Leo (El León)",
      "origen": "Grecia",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "Hermano menor de Aioros, cargó con el estigma de ser considerado el hermano de un traidor hasta descubrir la verdad sobre la conspiración del Patriarca.",
      "tecnicas": "Lightning Plasma (Relámpago de Plasma), Lightning Bolt (Relámpago Voltio), Photon Burst (Estallido de Fotones).",
      "imagen": "../img/AioriadeLeo.jpg"
    },
    {
      "id": 6,
      "nombre": "Shaka de Virgo",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Virgo (La Virgen)",
      "origen": "India",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "Conocido como el hombre más cercano a un dios debido a su profundo dominio del budismo y la meditación. Mantiene sus ojos cerrados para acumular el máximo cosmos.",
      "tecnicas": "Tenbu Hōrin (Tesoro del Cielo), Rikudō Rinne (Seis Caminos de la Reencarnación), Tenma Kōfuku (Conquista del Cielo).",
      "imagen": "../img/ShakadeVirgo.jpg"
    },
    {
      "id": 7,
      "nombre": "Dohko de Libra",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Libra (La Balanza)",
      "origen": "China",
      "año_de_nacimiento": "1725",
      "edad": "261 años (apariencia física de joven gracias al Misopethamenos)",
      "genero": "Masculino",
      "historia": "El único sobreviviente, junto a Shion, de la pasada Guerra Santa del siglo XVIII. Vigilaba la torre maléfica en los Cinco Picos de China encomendado por Athena.",
      "tecnicas": "Rozan Hyaku Ryū Ha (Cien Dragones de Rozan), Rozan Shō Ryū Ha (Dragón Naciente de Rozan).",
      "imagen": "../img/DohkodeLibra.jpg"
    },
    {
      "id": 8,
      "nombre": "Milo de Escorpio",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Escorpio (El Escorpión)",
      "origen": "Grecia",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "Un caballero apasionado y de férreos principios que castiga a los intrusos mediante las catorce agujas carmesí, reconociendo el valor de sus oponentes en combate.",
      "tecnicas": "Scarlet Needle (Aguja Escarlata), Restriction (Restricción).",
      "imagen": "../img/MilodeEscorpio.jpg"
    },
    {
      "id": 9,
      "nombre": "Aioros de Sagitario",
      "categoria": "Oro",
      "saga": "Santuario (Póstumo / Flashbacks)",
      "constelacion": "Sagitario (El Arquero)",
      "origen": "Grecia",
      "año_de_nacimiento": "1972",
      "edad": "14 años (fallecido)",
      "genero": "Masculino",
      "historia": "Considerado el candidato ideal para Patriarca, salvó a la bebé Athena de los planes asesinos de Saga, sacrificando su vida para protegerla y dejarla en manos de Mitsumasa Kido.",
      "tecnicas": "Atomic Thunderbolt (Relámpago Atómico), Infinite Break (Ruptura Infinita).",
      "imagen": "../img/AiorosdeSagitario.jpg"
    },
    {
      "id": 10,
      "nombre": "Shura de Capricornio",
      "categoria": "Oro",
      "saga": "Santuario, Hades",
      "constelacion": "Capricornio (La Cabra / La C. Marina)",
      "origen": "España",
      "año_de_nacimiento": "1963",
      "edad": "23 años",
      "genero": "Masculino",
      "historia": "El caballero a quien Athena le otorgó la espada sagrada Excalibur en sus extremidades. Inicialmente fiel al Patriarca por ignorancia, legó su técnica a Shiryu antes de expiar sus culpas.",
      "tecnicas": "Excalibur, Jumping Stone (Piedra Saltarina)",
      "imagen": "../img/ShuradeCapricornio.jpg"
    },
    {
      "id": 11,
      "nombre": "Camus de Acuario",
      "categoria": "Oro",
      "saga": "Santuario / Hades",
      "constelacion": "Acuario (El Portador de Agua)",
      "origen": "Francia",
      "año_de_nacimiento": "1966",
      "edad": "20 años",
      "genero": "Masculino",
      "historia": "El maestro del hielo. Maestro directo de Hyoga (en el anime) o de Isaac (en el manga), buscaba enseñar la resignación ante la muerte y la frialdad en el combate a través del cero absoluto.",
      "tecnicas": "Aurora Execution (Ejecución de la Aurora), Kholodny Smerch (Ciclón Congelante), Diamond Dust (Polvo de Diamante).",
      "imagen": "../img/CamusdeAcuario.jpg"
    },
    {
      "id": 12,
      "nombre": "Afrodita de Piscis",
      "categoria": "Oro",
      "saga": "Santuario / Hades",
      "constelacion": "Piscis (Los peces)",
      "origen": "Suecia",
      "año_de_nacimiento": "1964",
      "edad": "22 años",
      "genero": "Masculino",
      "historia": "Famoso por su belleza celestial y por utilizar rosas venenosas como armas letales. Sabía de la corrupción del Patriarca pero sostenía que la fuerza es el único orden válido para mantener la paz mundial.",
      "tecnicas": "Royal Demon Rose (Rosas Demoníacas Reales), Piranha Rose (Rosas Piraña), Bloody Rose (Rosa Sangrienta).",
      "imagen": "../img/AfroditadePiscis.jpg"
    },
    {
      "id": 13,
      "nombre": "Seiya de Pegaso",
      "categoria": "Bronce",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Pegaso (El Caballo Alado)",
      "origen": "Japón",
      "año_de_nacimiento": "1973",
      "edad": "13 años",
      "genero": "Masculino",
      "historia": "Protagonista principal de la serie. Entrenado en el Santuario por Marin de Águila, destaca por su indomable espíritu de lucha y su persistencia para levantarse sin importar cuántas veces sea derribado.",
      "tecnicas": "Pegasus Ryūsei Ken (Meteoro de Pegaso), Pegasus Suisei Ken (Cometa de Pegaso), Pegasus Rolling Crush (Turbulencia de Pegaso).",
      "imagen": "../img/SeiyadePegaso.jpg"
    },
    {
      "id": 14,
      "nombre": "Shiryu de Dragón",
      "categoria": "Bronce",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Dragón (El Dragón)",
      "origen": "Japón",
      "año_de_nacimiento": "1972",
      "edad": "14 años",
      "genero": "Masculino",
      "historia": "Entrenado por el viejo maestro Dohko en los Cinco Picos de Rozan. Es un estratega prudente y noble, dispuesto a arriesgar su vida y su vista por sus amigos utilizando el escudo y el puño del dragón",
      "tecnicas": "Rozan Shō Ryū Ha (Dragón Naciente), Rozan Ryū Hishō (Dragón Vuelo de Rozan), Rozan Kō Ryū Ha (Ultimo Dragón de Rozan Excalibur).",
      "imagen": "../img/ShiryudeDragon.jpg"
    },
    {
      "id": 15,
      "nombre": "Hyoga de Cisne",
      "categoria": "Bronce",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Cisne (Cygnus)",
      "origen": "Rusia",
      "año_de_nacimiento": "1972",
      "edad": "14 años",
      "genero": "Masculino",
      "historia": "Nacido en Siberia, carga con la trágica pérdida de su madre atrapada en el fondo del mar congelado. Su entrenamiento combina la frialdad táctica con un profundo apego emocional hacia sus seres queridos.",
      "tecnicas": "Diamond Dust (Polvo de Diamante), Aurora Thunder Attack (Rayo de Aurora), Aurora Execution (Ejecución de la Aurora).",
      "imagen": "../img/HyogadeCisne.jpg"
    },
    {
      "id": 16,
      "nombre": "Shun de Andrómeda",
      "categoria": "Bronce",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Andrómeda (La Princesa Andrómeda)",
      "origen": "Japón",
      "año_de_nacimiento": "1973",
      "edad": "13 años",
      "genero": "Masculino",
      "historia": "De naturaleza pacífica y compasiva, detesta la violencia pero posee un cosmos inmenso y oculto vinculado al mismísimo dios Hades. Protegido por sus cadenas estelares de ataque y defensa",
      "tecnicas": "Nebula Chain (Cadena Nebular), Nebula Storm (Tormenta Nebular), Rolling Defense (Defensa Rodante).",
      "imagen": "../img/ShundeAndromeda.jpg"
    },
    {
      "id": 17,
      "nombre": "Ikki de Fénix",
      "categoria": "Bronce",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Fénix (Phoenix)",
      "origen": "Japón",
      "año_de_nacimiento": "1971",
      "edad": "15 años",
      "genero": "Masculino",
      "historia": "Hermano mayor de Shun. Entrenado en la brutal Isla de la Muerte, se convirtió inicialmente en un enemigo vengativo antes de regresar como el aliado más poderoso y solitario de los protagonistas, capaz de resucitar de sus cenizas.",
      "tecnicas": "Hō Yoku Ten Shō (Alas del Fénix), Hō Ō Gen Ma Ken (Puño Fantasma del Fénix).",
      "imagen": "../img/IkkideFenix.jpg"
    },
    {
      "id": 18,
      "nombre": "Marin de Águila",
      "categoria": "Plata",
      "saga": "Santuario, Hades",
      "constelacion": "Águila (Aquila)",
      "origen": "Japón",
      "año_de_nacimiento": "1970",
      "edad": "16 años",
      "genero": "Femenino",
      "historia": "Maestra de Seiya en el Santuario. Aunque oculta su rostro tras una máscara por las leyes de las amazonas, guía y protege discretamente a Seiya durante sus misiones más difíciles.",
      "tecnicas": "Kū Ken (Puño del Vacío), Ryūsei Ken de Águila.",
      "imagen": "../img/MarindeAguila.jpg"
    },
    {
      "id": 19,
      "nombre": "Shaina de Ofiuco",
      "categoria": "Plata",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Sagitario",
      "origen": "Italia",
      "año_de_nacimiento": "1970",
      "edad": "16 años",
      "genero": "Femenino",
      "historia": "Inicialmente rival acérrima de Seiya tras ser derrotada y ver su rostro al descubierto. Con el tiempo, sus sentimientos hacia él se transforman en una profunda lealtad y afecto protector.",
      "tecnicas": "Thunder Claw (Garra del Trueno), Cobra Constriction (Constricción de la Cobra).",
      "imagen": "../img/ShainadeOfiuco.jpg"
    },
    {
      "id": 20,
      "nombre": "Misty de Lagartija",
      "categoria": "Plata",
      "saga": "Santuario",
      "constelacion": "Lagartija (Lacerta)",
      "origen": "Francia",
      "año_de_nacimiento": "1970",
      "edad": "16 años",
      "genero": "Masculino",
      "historia": "Un caballero obsesionado con su propia perfección física y belleza. Fue el primer Santo de Plata enviado por el Santuario para eliminar a Seiya y sus amigos, siendo derrotado por el poder del meteoro de Pegaso.",
      "tecnicas": "Kū Sō (Presión de Aire / Muro de Aire), Maroku (Reflejo defensivo de cosmos).",
      "imagen": "../img/MistydeLagarto.jpg"
    },
    {
      "id": 21,
      "nombre": "Argol de Perseo",
      "categoria": "Plata",
      "saga": "Santuario",
      "constelacion": "Perseo (Perseus)",
      "origen": "Arabia Saudita",
      "año_de_nacimiento": "1969",
      "edad": "17 años",
      "genero": "Masculino",
      "historia": "Poseedor del temible Escudo de Medusa, capaz de petrificar instantáneamente a cualquier oponente que lo mire. Fue una de las pruebas más difíciles para los Caballeros de Bronce hasta el sacrificio de Shiryu.",
      "tecnicas": "Medusa's Head (Petrificación con el Escudo de Medusa), Nephilim / Técnicas físicas de combate de plata.",
      "imagen": "../img/AlgoldePerseo.jpg"
    },
    {
      "id": 22,
      "nombre": "Orfeo de Lira",
      "categoria": "Plata",
      "saga": "Hades (Inframundo)",
      "constelacion": "Lira (Lyra)",
      "origen": "Grecia",
      "año_de_nacimiento": "1967",
      "edad": "19 años",
      "genero": "Masculino",
      "historia": "Considerado el Santo de Plata más poderoso, famoso por tocar melodías capaces de conmover tanto a los hombres como a los dioses. Descendió voluntariamente al Inframundo (Hades) para rescatar el alma de su amada Eurídice, quedándose atrapado allí tras un engaño de Faraón de Esfinge. Años más tarde, ayuda secretamente a Seiya y Shun en su lucha contra Hades e intenta asesinar al dios del Inframundo con su música antes de sacrificar su vida en el combate.",
      "tecnicas": "Stringer Nocturne (Nocturno de Cuerdas), Death Trip Serenade (Serenata del Viaje a la Muerte), Stringer Fine (Fin de Cuerdas).",
      "imagen": "../img/OrfeodeLira.jpg"
    },
    {
      "id": 23,
      "nombre": "Athena (Saori Kido)",
      "categoria": "Diosa de la Guerra y la Sabiduría / Divinidad",
      "saga": "Santuario, Poseidón, Hades",
      "constelacion": "Ninguna (su constelación protectora es la Tierra, aunque posee un ropaje sagrado divino y una armadura divina en el mito y en la saga de Hades)",
      "origen": "Olimpo / Japón (reencarnación terrenal en el siglo XX)",
      "año_de_nacimiento": "1973",
      "edad": "13 años (durante el arco inicial del Santuario; su espíritu es milenario)",
      "genero": "Femenino",
      "historia": "La reencarnación de la diosa Athena en la era moderna, rescatada de los intentos de asesinato del Patriarca impostor (Saga de Géminis) por Aioros de Sagitario cuando era una bebé y criada por Mitsumasa Kido. Aunque al inicio desconoce su divinidad, asume su rol como protectora de la Tierra y de sus Santos, guiándolos a través de las Guerras Santas con un profundo amor por la humanidad y sacrificando su vida y su sangre para despertar la Armadura Divina.",
      "tecnicas": "Cosmos Divino (Poder restaurador y purificador), Exclamación de Athena (invocación indirecta mediante sus caballeros), Nike (báculo de la victoria capaz de arrojar energía divina), Escudo de Athena (emite una luz capaz de disipar la oscuridad y sellar maldiciones o divinidades).",
      "imagen": "../img/AtenaSaoriKido.jpg"
    }
  ]
}
