// Partidos 2027 jugados por el jugador de la ficha
(() => {
    const quien = new URLSearchParams(location.search).get("user");
    const filas = [];
    [...PARTIDOS_2027].sort((x, y) => y.fecha.localeCompare(x.fecha)).forEach(p => {
        [["a","b"],["b","a"]].forEach(([yo, rival]) => {
            const j = p[yo].jugadores.find(o => o.n === quien);
            if (!j) return;
            const d = p[yo].goles - p[rival].goles, r = d > 0 ? "G" : d < 0 ? "P" : "E";
            filas.push(`<tr><td>${esc(p.fecha)}</td><td>${esc(p[rival].nombre)}</td><td><b class="res ${r}">${r}</b> ${p[yo].goles}-${p[rival].goles}</td><td>${esc(j.min)}</td><td>${esc(j.pos)}</td><td>${j.g}</td><td>${j.as}</td><td>${j.am}</td><td>${j.ro}</td><td>${notaHTML(j.nota)}</td></tr>`);
        });
    });
    document.getElementById("registro").innerHTML = filas.length
        ? `<table><thead><tr><th>Fecha</th><th>Rival</th><th>Resultado</th><th>Min</th><th>Pos.</th><th>⚽</th><th>🦵</th><th>🟨</th><th>🟥</th><th>★</th></tr></thead><tbody>${filas.join("")}</tbody></table>`
        : "<p>Todavía no tiene partidos registrados en 2027.</p>";
})();
