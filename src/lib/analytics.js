export function track(evento, parametros = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", evento, parametros);
}

export function trackBusqueda(termino, cantidadResultados) {
  const t = (termino || "").trim().toLowerCase();
  if (t.length < 2) return;
  track("search", { search_term: t, resultados: cantidadResultados ?? 0 });
}

export function trackClickFarmacia({ farmacia, producto, precio }) {
  track("click_farmacia", {
    farmacia,
    producto,
    value: Number(precio) || 0,
    currency: "PYG",
  });
}

export function trackCompartir({ producto, medio = "whatsapp" }) {
  track("share", { method: medio, item_id: producto });
}
