// La tabla se calcula sola con los partidos de partidos_2027_datos.js
const PLANTILLA = ["Aslan", "Dawins", "Wenderly", "Eliant", "Sebastián", "Jeremy", "Daniel", "Joelfry", "Nicolás", "Adonys", "Dylan", "Gari", "Welfry", "Geraldo", "Christian", "Oscar", "Leo", "Obed", "Lecnar", "Abiel", "Niño", "Jacob", "Josue", "Gael", "Erick", "Fernando", "Emmanuel"];
const totales = new Map(PLANTILLA.map(n => [n, { nombre:n, partidos:0, goles:0, asistencias:0, mvp:0 }]));
PARTIDOS_2027.forEach(p => [...p.a.jugadores, ...p.b.jugadores].forEach(j => {
    // No cuentan los huecos sin nombre ni quien tenga 0 minutos
    if (!j.n || j.min === 0) return;
    if (!totales.has(j.n)) totales.set(j.n, { nombre:j.n, partidos:0, goles:0, asistencias:0, mvp:0 });
    const t = totales.get(j.n);
    t.partidos++;
    t.goles += Number(j.g) || 0;
    t.asistencias += Number(j.as) || 0;
    if (j.mvp) t.mvp++;
}));
const jugadores_actual = [...totales.values()];



let maxGoles = 0;
let maxAsistencias = 0;
let maxGMasA = 0;
let maxMvp = 0;

jugadores_actual.forEach(j => {
    j.gp = j.partidos > 0 ? (j.goles / j.partidos).toFixed(2) : "0.00";
    j.ap = j.partidos > 0 ? (j.asistencias / j.partidos).toFixed(2) : "0.00";
    j.gMasA = j.goles + j.asistencias;
    j.puntaje = (j.goles * 3) + (j.asistencias * 2);

    if (j.goles > maxGoles) maxGoles = j.goles;
    if (j.asistencias > maxAsistencias) maxAsistencias = j.asistencias;
    if (j.gMasA > maxGMasA) maxGMasA = j.gMasA;
    if (j.mvp > maxMvp) maxMvp = j.mvp;
});

jugadores_actual.forEach(j => {
    let titulosArray = [];
    
    if (j.goles === maxGoles && maxGoles > 0) titulosArray.push("⚽");
    if (j.asistencias === maxAsistencias && maxAsistencias > 0) titulosArray.push("🦵");
    if (j.gMasA === maxGMasA && maxGMasA > 0) titulosArray.push("⚔️");
    if (j.mvp === maxMvp && maxMvp > 0) titulosArray.push("⭐");

    j.titulo = titulosArray.join(" ");
});

jugadores_actual.sort((a, b) => b.puntaje - a.puntaje);

const cuerpoTabla = document.getElementById("cuerpo_tabla");

jugadores_actual.forEach((j, index) => {
    const fila = document.createElement("tr");
    let claseFila = "";
    if (index === 0) claseFila = "primer_lugar";
    
    fila.innerHTML = `
        <td class="${claseFila}"><strong>${index + 1}</strong></td>
        <td><strong>${j.nombre}</strong></td>
        <td>${j.partidos}</td>
        <td>${j.goles}</td>
        <td>${j.asistencias}</td>
        <td class="calculado">${j.gp}</td>
        <td class="calculado">${j.ap}</td>
        <td class="calculado gol_mas_asistencia">${j.gMasA}</td>
        <td class="destacado">${j.puntaje}</td>
        <td class="emojis" title="Logros de Temporada">${j.titulo || "-"}</td>
        <td>${j.mvp}</td>
    `;
    cuerpoTabla.appendChild(fila);
});