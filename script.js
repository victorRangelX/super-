const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");

// Elementos del modal
const modal = document.getElementById("modal");
const cerrar = document.getElementById("cerrar");
const titulo = document.getElementById("titulo");
const tituloOriginal = document.getElementById("tituloOriginal");
const director = document.getElementById("director");
const anio = document.getElementById("anio");
const descripcion = document.getElementById("descripcion");
const score = document.getElementById("score");

// Funciones para cerrar modal
cerrar.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};

let personajes = [];


async function cargarDatos() {
  try {
    const res = await fetch("https://akabab.github.io/superhero-api/api/all.json");
    personajes = await res.json();
    mostrarHeroes(personajes.slice(0, 20)); 
  } catch (error) {
    console.error("Error:", error);
    contenedor.innerHTML = "<p>Error al cargar los datos</p>";
  }
}


function mostrarHeroes(lista) {
  contenedor.innerHTML = "";

  lista.forEach((heroe) => {
    const card = document.createElement("div");
    card.classList.add("card");

    // Datos para la tarjeta principal
    const nombre = heroe.name;
    const nombre2 = heroe.biography.alignment;
     const NombreReal = heroe.biography.fullName;
    const img = heroe.images.sm;
    const poder = heroe.powerstats.strength;
    const Primera = heroe.biography.firstAppearance;

    const editorial = heroe.biography.publisher || "N/A";

    card.innerHTML = `
      <img src="${img}" alt="${nombre}" style="width:100%">
      <h2> Nombre:   ${nombre}</h2>
      <p>Identidad:  ${NombreReal}</p>
      <h2> Bueno o malo:  ${nombre2}</h2>
          <p>Nivel de poder:  ${poder}</p>
          <p>Primera Aparicion:  ${Primera}</p>
      <p>Editorial de creacion:  ${editorial}</p>
    `;

    card.addEventListener("click", () => {
      // Mapeo de datos a tus IDs de HTML
      titulo.textContent = heroe.name;
      tituloOriginal.textContent = heroe.biography.fullName || "Desconocido";
      anio.textContent = heroe.biography.placeOfBirth || "Desconocido";
      modal.style.display = "block";
    });

    contenedor.appendChild(card);
  });
}

// Lógica del buscador
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  const filtrados = personajes.filter(p => 
    p.name.toLowerCase().includes(texto)
  );
  mostrarHeroes(filtrados.slice(0, 20));
});

// Iniciar app
cargarDatos();