// Ordena la tabla al hacer clic en el título de una columna
(() => {
    const cuerpo = document.getElementById("cuerpo_tabla");
    const columnas = [...document.querySelectorAll("thead th")];

    columnas.forEach((th, i) => {
        const nombre = th.textContent;
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = nombre;
        th.replaceChildren(boton);

        boton.addEventListener("click", () => {
            // Primer clic: Posición y Jugador de menor a mayor; las demás de mayor a menor
            const actual = th.getAttribute("aria-sort");
            const sentido = actual ? (actual === "ascending" ? -1 : 1) : (i < 2 ? 1 : -1);
            columnas.forEach(c => c.removeAttribute("aria-sort"));
            th.setAttribute("aria-sort", sentido === 1 ? "ascending" : "descending");

            const valor = fila => {
                const texto = fila.cells[i].textContent.trim();
                if (nombre === "Jugador") return texto;
                if (nombre === "Título") return (texto.match(/⚽|🦵|⚔️|⭐/gu) || []).length;
                const n = parseFloat(texto);
                return Number.isNaN(n) ? -1 : n;
            };

            const filas = [...cuerpo.rows].sort((a, b) => {
                const x = valor(a), y = valor(b);
                const r = typeof x === "string" ? x.localeCompare(y, "es") : x - y;
                // Empate: se respeta la posición original
                return r * sentido || parseInt(a.cells[0].textContent) - parseInt(b.cells[0].textContent);
            });
            cuerpo.append(...filas);
        });
    });
})();

// Oro, plata y bronce para los tres primeros puestos (solo si ya tienen puntos)
[...document.getElementById("cuerpo_tabla").rows].forEach(fila => {
    const puesto = parseInt(fila.cells[0].textContent);
    if (puesto <= 3 && Number(fila.cells[8].textContent) > 0) fila.classList.add("top" + puesto);
});
