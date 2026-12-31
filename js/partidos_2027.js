(() => {
    const CLAVE = "duraman_partidos_2027";
    let datos = structuredClone(PARTIDOS_2027), actual = 0, borrador = false;
    try {
        const g = JSON.parse(localStorage.getItem(CLAVE));
        if (Array.isArray(g)) { datos = g; borrador = true; }
    } catch (e) {}
    const $ = id => document.getElementById(id);
    // [x, y] en % de media cancha, atacando hacia la derecha
    const POS = { PO:[9,50], LI:[28,13], DFC:[27,50], LD:[28,87], MCD:[45,50], MC:[58,50], MCO:[71,50], EI:[76,16], ED:[76,84], DC:[89,50] };
    const CAMPOS = [["num","N.º","number"],["n","Nombre","text"],["pos","Pos.",""],["nota","Nota","number"],["min","Min","number"],["g","Goles","number"],["as","Asist.","number"],["am","Amar.","number"],["ro","Roja","number"],["salio","Salió min","number"],["cap","Cap.","checkbox"], ["mvp","MVP","checkbox"]];
    const jugador = i => ({ num:i + 1, n:"", pos:["PO","DFC","DFC","MC","EI","ED","DC"][i] || "MC", nota:"", min:90, g:0, as:0, am:0, ro:0, salio:"", cap:false, mvp:false });
    const equipo = nombre => ({ nombre, goles:0, jugadores:Array.from({ length:7 }, (_, i) => jugador(i)) });

    function guardar() {
        borrador = true;
        try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) {}
    }

    function cancha() {
        const p = datos[actual];
        $("aviso").hidden = !borrador;
        $("selector").innerHTML = datos.map((m, i) => `<option value="${i}"${i === actual ? " selected" : ""}>${esc(m.fecha)} · ${esc(m.a.nombre)} vs ${esc(m.b.nombre)}</option>`).join("");
        if (!p) { $("partido").innerHTML = "<p>Aún no hay partidos. Abre el editor y pulsa «Nuevo partido».</p>"; return; }
        const fichas = ["a","b"].map(lado => p[lado].jugadores.map((j, i, lista) => {
            const iguales = lista.filter(o => o.pos === j.pos), k = iguales.indexOf(j);
            let [x, y] = POS[j.pos] || POS.MC;
            y += (k - (iguales.length - 1) / 2) * Math.min(26, 80 / iguales.length);
            x /= 2;
            if (lado === "b") { x = 100 - x; y = 100 - y; }
            const foto = j.n ? `<img src="assets/img/jugadores/${encodeURIComponent(j.n)}.jpg" alt="" onerror="this.remove()">` : "";
            return `<div class="jug" style="left:${x}%;top:${Math.max(9, Math.min(91, y))}%">
                <div class="cara">${esc((j.n || "?")[0])}${foto}</div>${j.nota ? notaHTML(j.nota) : ""}
                <small class="cambio">${j.salio ? `⬅ ${esc(j.salio)}'` : ""}</small>
                <small class="iconos">${"⚽".repeat(j.g)}${"🦵".repeat(j.as)}${"🟨".repeat(j.am)}${"🟥".repeat(j.ro)}${j.mvp ? "⭐" : ""}</small>
                <span>${j.cap ? "Ⓒ " : ""}${esc(j.num)} ${esc(j.n || "Jugador")}</span></div>`;
        }).join("")).join("");
        $("partido").innerHTML = `<div class="marcador"><strong>${esc(p.a.nombre)}</strong><em>${p.a.goles} - ${p.b.goles}</em><strong>${esc(p.b.nombre)}</strong></div>
            <div class="tabla_scroll"><div class="campo">${fichas}</div></div>`;
    }

    function editor() {
        const p = datos[actual];
        if (!p) { $("formulario").innerHTML = ""; return; }
        const celda = (j, l, i, [c, t, tipo]) => {
            const at = `data-l="${l}" data-i="${i}" data-c="${c}" aria-label="${t}"`;
            if (c === "pos") return `<select ${at}>${Object.keys(POS).map(k => `<option${k === j.pos ? " selected" : ""}>${k}</option>`).join("")}</select>`;
            if (tipo === "checkbox") return `<input type="checkbox" ${at}${j[c] ? " checked" : ""}>`;
            return `<input type="${tipo}" ${at} value="${esc(j[c])}"${tipo === "number" ? ` min="0" step="${c === "nota" ? 0.1 : 1}"` : ` list="nombres"`}>`;
        };
        $("formulario").innerHTML = `<label>Fecha <input type="date" data-c="fecha" value="${esc(p.fecha)}"></label>` + ["a","b"].map(l => `
            <fieldset><legend>Equipo ${l.toUpperCase()}</legend>
            <label>Nombre <input data-l="${l}" data-c="nombre" value="${esc(p[l].nombre)}"></label>
            <label>Goles <input type="number" min="0" data-l="${l}" data-c="goles" value="${p[l].goles}"></label>
            <div class="tabla_scroll"><table class="edicion"><thead><tr>${CAMPOS.map(c => `<th>${c[1]}</th>`).join("")}<th></th></tr></thead><tbody>
            ${p[l].jugadores.map((j, i) => `<tr>${CAMPOS.map(c => `<td>${celda(j, l, i, c)}</td>`).join("")}<td><button type="button" data-quitar="${l}" data-i="${i}">Quitar</button></td></tr>`).join("")}
            </tbody></table></div><button type="button" data-agregar="${l}">Añadir jugador</button></fieldset>`).join("");
    }
    const todo = () => { cancha(); editor(); };

    $("formulario").addEventListener("change", e => {
        const { l, i, c } = e.target.dataset, p = datos[actual];
        const destino = i !== undefined ? p[l].jugadores[i] : l ? p[l] : p;
        const v = e.target.value;
        destino[c] = e.target.type === "checkbox" ? e.target.checked : e.target.type === "number" ? (v === "" ? "" : Math.max(0, Number(v))) : v.trim();
        guardar(); cancha();
    });
    $("formulario").addEventListener("click", e => {
        const { agregar, quitar, i } = e.target.dataset;
        if (agregar) { const lista = datos[actual][agregar].jugadores; lista.push(jugador(lista.length)); }
        else if (quitar) datos[actual][quitar].jugadores.splice(i, 1);
        else return;
        guardar(); todo();
    });
    $("selector").onchange = e => { actual = Number(e.target.value); todo(); };
    $("nuevo").onclick = () => {
        actual = datos.push({ fecha:new Date().toLocaleDateString("en-CA"), a:equipo("Equipo A"), b:equipo("Equipo B") }) - 1;
        guardar(); todo();
    };
    $("borrar").onclick = () => {
        if (!datos[actual] || !confirm("¿Borrar este partido?")) return;
        datos.splice(actual, 1); actual = 0; guardar(); todo();
    };
    $("descartar").onclick = () => {
        if (!confirm("¿Descartar tus cambios y volver a lo publicado?")) return;
        try { localStorage.removeItem(CLAVE); } catch (e) {}
        location.reload();
    };
    $("descargar").onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([`const PARTIDOS_2027 = ${JSON.stringify(datos, null, 2)};\n`], { type:"text/javascript" }));
        a.download = "partidos_2027_datos.js";
        a.click();
    };
    todo();
})();
