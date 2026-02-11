const contenedorResultados = document.getElementById("resultados");
const botonPaletas = document.getElementById("btnPaletas");
const botonColores = document.getElementById("btnColores");


botonColores.addEventListener("click", async () => {
  contenedorResultados.innerHTML = "Cargando colores...";

  try {
    const respuesta = await fetch(
      "https://api.allorigins.win/raw?url=https://www.colourlovers.com/api/colors?format=json"
    );

    const datos = await respuesta.json();

    contenedorResultados.innerHTML = "";

    datos.slice(0, 10).forEach(color => {
      const tarjeta = document.createElement("div");
      tarjeta.className = "tarjeta";

      const cajaColor = document.createElement("div");
      cajaColor.className = "color-box";
      cajaColor.style.backgroundColor = `#${color.hex}`;

      cajaColor.addEventListener("click", () => {
        const url = `detalle.html?tipo=color&nombre=${encodeURIComponent(
          color.title
        )}&hex=${color.hex}&r=${color.rgb?.red || 0}&g=${color.rgb?.green || 0}&b=${color.rgb?.blue || 0}`;

        window.open(url, "_blank");
      });

      const contenedorPaleta = document.createElement("div");
      contenedorPaleta.className = "palette";
      contenedorPaleta.appendChild(cajaColor);

      const titulo = document.createElement("h3");
      titulo.textContent = color.title || "Sin nombre";

      const codigoHex = document.createElement("p");
      codigoHex.textContent = `#${color.hex}`;

      tarjeta.appendChild(titulo);
      tarjeta.appendChild(contenedorPaleta);
      tarjeta.appendChild(codigoHex);

      contenedorResultados.appendChild(tarjeta);
    });
  } catch (error) {
    console.error("Error cargando colores:", error);
    contenedorResultados.innerHTML = "Error al cargar colores.";
  }
});

botonPaletas.addEventListener("click", async () => {
  contenedorResultados.innerHTML = "Cargando paletas...";

  try {
    const respuesta = await fetch(
      "https://api.allorigins.win/raw?url=https://www.colourlovers.com/api/palettes?format=json"
    );

    const datos = await respuesta.json();

    contenedorResultados.innerHTML = "";

    datos.slice(0, 10).forEach(paleta => {
      const tarjeta = document.createElement("div");
      tarjeta.className = "tarjeta";

      const titulo = document.createElement("h3");
      titulo.textContent = paleta.title || "Sin título";

      const contenedorPaleta = document.createElement("div");
      contenedorPaleta.className = "palette";

      paleta.colors.forEach(hex => {
        const cajaColor = document.createElement("div");
        cajaColor.className = "color-box";
        cajaColor.style.backgroundColor = `#${hex}`;

        cajaColor.addEventListener("click", () => {
          const url = `detalle.html?tipo=paleta&nombre=${encodeURIComponent(
            paleta.title
          )}&hex=${hex}`;

          window.open(url, "_blank");
        });

        contenedorPaleta.appendChild(cajaColor);
      });

      tarjeta.appendChild(titulo);
      tarjeta.appendChild(contenedorPaleta);

      contenedorResultados.appendChild(tarjeta);
    });
  } catch (error) {
    console.error("Error cargando paletas:", error);
    contenedorResultados.innerHTML = "Error al cargar paletas.";
  }
});
