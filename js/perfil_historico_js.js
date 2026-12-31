const params = new URLSearchParams(window.location.search);

const nombre = params.get("user");
const partidos = parseInt(params.get("pj")) || 0;
const goles = parseInt(params.get("g")) || 0;
const asistencias = parseInt(params.get("a")) || 0;
const mvp = parseInt(params.get("mvp")) || 0;
const titulo = params.get("t");

const posicion = params.get("pos") || "No especificada";
const nacionalidad = params.get("nac") || "No especificada";
const edad = params.get("edad") || "N/A";

if (nombre) {
    document.title = `Ficha de ${nombre} - Duraman FC`;
    document.getElementById("perf-nombre").innerText = nombre;

    // Foto del jugador; si no existe, queda la imagen genérica
    const foto = document.querySelector(".avatar-jugador");
    foto.onerror = () => { foto.onerror = null; foto.src = "assets/img/perfil.png"; };
    foto.src = `assets/img/jugadores/${encodeURIComponent(nombre)}.jpg`;
    foto.alt = nombre;
    document.getElementById("perf-titulo").innerText = (titulo && titulo !== "-") ? titulo : "Miembro de Duraman FC";
    
    // La primera posición de la lista es la primaria; las demás son "Otros"
    const POSICIONES = {
        PO: ["Portero", 50, 90], DFC: ["Defensa Central", 50, 75],
        LI: ["Lateral Izquierdo", 16, 70], LD: ["Lateral Derecho", 84, 70],
        MCD: ["Mediocentro Defensivo", 50, 61], MC: ["Mediocentro", 50, 45],
        MCO: ["Mediocentro Ofensivo", 50, 27], EI: ["Extremo Izquierdo", 16, 27],
        ED: ["Extremo Derecho", 84, 27], DC: ["Delantero", 50, 10]
    };
    const codigos = posicion.split("/").filter(c => POSICIONES[c]);
    const nombres = codigos.map(c => POSICIONES[c][0]);
    document.getElementById("perf-posicion").innerText = nombres[0] || "No especificada";
    document.getElementById("perf-otras").innerText = nombres.slice(1).join(", ") || "Ninguna";
    codigos.forEach((c, i) => {
        const marca = document.createElement("span");
        marca.className = i === 0 ? "marca primaria" : "marca";
        marca.textContent = c;
        marca.style.left = POSICIONES[c][1] + "%";
        marca.style.top = POSICIONES[c][2] + "%";
        document.getElementById("perf-cancha").appendChild(marca);
    });
    document.getElementById("perf-nacionalidad").innerText = nacionalidad;
    document.getElementById("perf-edad").innerText = `${edad} años`;

    document.getElementById("perf-partidos").innerText = partidos;
    document.getElementById("perf-goles").innerText = goles;
    document.getElementById("perf-asistencias").innerText = asistencias;
    document.getElementById("perf-mvp").innerText = mvp;

    const gp = partidos > 0 ? (goles / partidos).toFixed(2) : "0.00";
    const ap = partidos > 0 ? (asistencias / partidos).toFixed(2) : "0.00";
    const gMasa = goles + asistencias;
    const puntos = (goles * 3) + (asistencias * 2);

    document.getElementById("perf-gp").innerText = gp;
    document.getElementById("perf-ap").innerText = ap;
    document.getElementById("perf-gmasa").innerText = gMasa;
    document.getElementById("perf-puntos").innerText = `${puntos} Pts`;
} else {
    document.getElementById("perf-nombre").innerText = "Jugador no encontrado";
}