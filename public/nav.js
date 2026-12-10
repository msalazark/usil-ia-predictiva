// Navegación común entre sesiones. Conserva ?sala= para no mezclar los votos de cada grupo.
(() => {
  const SESSIONS = ["Comercial y Clientes", "Personas y Finanzas", "Operaciones y autopsia", "Del caso al agente"];
  const query = location.search;
  const match = location.pathname.match(/sesion-(\d)/); // sirve con y sin ".html"

  // Portada: solo se agrega la sala a los enlaces existentes
  if (!match) {
    document.querySelectorAll('a[href^="sesion-"]').forEach(a => {
      const [page, hash] = a.getAttribute("href").split("#");
      a.href = page + query + (hash ? "#" + hash : "");
    });
    return;
  }

  const current = Number(match[1]);
  const url = n => `sesion-${n}.html${query}`;
  const home = `index.html${query}`;

  const style = document.createElement("style");
  style.textContent = `
    .snav{background:#030f45;font:600 13px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
    .snav div{max-width:1240px;margin:0 auto;padding:8px 20px;display:flex;flex-wrap:wrap;gap:6px}
    .snav a{color:#dbe4ff;text-decoration:none;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.18)}
    .snav a:hover{border-color:#fff}
    .snav a[aria-current="page"]{background:#fff;color:#051e7b;border-color:#fff}
    .spager{max-width:1240px;margin:32px auto 0;padding:16px 20px 28px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font:600 14px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
    .spager a{background:#051e7b;color:#fff;text-decoration:none;padding:10px 16px;border-radius:10px}
  `;
  document.head.appendChild(style);

  const link = (href, text, active) => `<a href="${href}"${active ? ' aria-current="page"' : ""}>${text}</a>`;

  const bar = document.createElement("nav");
  bar.className = "snav";
  bar.setAttribute("aria-label", "Sesiones");
  bar.innerHTML = "<div>" + link(home, "☰ Índice") +
    SESSIONS.map((name, i) => link(url(i + 1), `${i + 1} · ${name}`, i + 1 === current)).join("") + "</div>";
  document.body.prepend(bar);

  const pager = document.createElement("nav");
  pager.className = "spager";
  pager.setAttribute("aria-label", "Sesión anterior y siguiente");
  pager.innerHTML =
    (current > 1 ? link(url(current - 1), `← Sesión ${current - 1}`) : link(home, "← Índice")) +
    (current < SESSIONS.length ? link(url(current + 1), `Sesión ${current + 1} →`) : link(home, "Índice →"));
  document.body.appendChild(pager);
})();
