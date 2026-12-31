const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const claseNota = n => n >= 8.5 ? "azul" : n >= 7 ? "verde" : "naranja";
const notaHTML = n => n ? `<b class="nota ${claseNota(n)}">${Number(n).toFixed(1)}</b>` : "-";
