(function () {
  const data = window.SALMAX;
  const page = document.body.dataset.page || "";

  const money = (value) =>
    new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value) + " €";

  const signed = (value) => {
    const formatted = money(Math.abs(value));
    if (value > 0) return "+" + formatted;
    if (value < 0) return "−" + formatted;
    return formatted;
  };

  function scenarioById(id) {
    return data.scenarios.find((item) => item.id === id) || data.scenarios[1];
  }

  const navItems = [
    ["index.html#benefits", "Benefits", "home"],
    ["modelle.html", "Modelle", "modelle"],
    ["preise.html", "Preise", "preise"],
    ["warum.html", "Warum SalMax", "warum"],
  ];

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="wrap nav">
        <a class="brand" href="index.html" aria-label="SalMax">
          <img src="assets/logo.png" alt="" width="168" height="56">
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">Menü</button>
        <nav class="nav-links" id="nav-links">
          ${navItems
            .map(
              ([href, label, key]) =>
                `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`
            )
            .join("")}
          <a class="btn btn-primary" href="musterrechnung.html">Erstgespräch vereinbaren</a>
        </nav>
      </div>`;
    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    const c = data.contact;
    footer.innerHTML = `
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <img class="footer-logo" src="assets/logo.png" alt="SalMax" width="150" height="50">
            <p>SalMax ist Ihr fester Partner für Nettolohnoptimierung und Mitarbeiter-Benefits – mit centgenauen Berechnungen, fertigen Unterlagen für die Lohnbuchhaltung und persönlicher Betreuung am Telefon.</p>
            <p>SalMax GmbH · Aystetter Weg 3 · 86497 Horgau · HRB 32447, Amtsgericht Augsburg · Geschäftsführer: Manuel Fechner. Hinweis: SalMax erbringt keine Steuer- oder Rechtsberatung und erstellt keine Lohnabrechnungen.</p>
          </div>
          <div>
            <h3>Angebot</h3>
            <p>Einzelne Benefit-Bausteine ab 4,00 € oder die komplette All-Inclusive-Betreuung mit festem Kostendeckel.</p>
            <ul>
              <li><a href="modelle.html">Modelle</a></li>
              <li><a href="index.html#benefits">Alle Benefits</a></li>
              <li><a href="preise.html">Preise &amp; Konditionen</a></li>
              <li><a href="musterrechnung.html">Musterrechnung anfordern</a></li>
            </ul>
          </div>
          <div>
            <h3>Unternehmen</h3>
            <p>Persönliche Begleitung für Unternehmen ab 1 Mitarbeiter – im engen Zusammenspiel mit Ihrer Steuerkanzlei.</p>
            <ul>
              <li><a href="warum.html">Warum SalMax</a></li>
              <li><a href="index.html#rollen">Rollen im Betrieb</a></li>
              <li><a href="preise.html#faq">Häufige Fragen</a></li>
            </ul>
          </div>
          <div>
            <h3>Kontakt</h3>
            <p>Direkt erreichbar – wir besprechen Ihre Ausgangslage unverbindlich am Telefon.</p>
            <ul>
              <li><a href="${c.phoneHref}">${c.phoneDisplay}</a></li>
              <li><a href="mailto:${c.email}">${c.email}</a></li>
              <li>${c.street}, ${c.city}</li>
              <li><a href="impressum.html">Impressum</a></li>
              <li><a href="datenschutz.html">Datenschutz</a></li>
            </ul>
          </div>
        </div>
        <div class="seals seals-foot">
          <a href="impressum.html"><img src="assets/seal-gmbh.svg" alt="Deutsche GmbH"></a>
          <a href="datenschutz.html"><img src="assets/seal-dsgvo.svg" alt="Datenschutz nach der DSGVO"></a>
          <a href="datenschutz.html"><img src="assets/seal-host.svg" alt="Hosting in Deutschland"></a>
        </div>
        <div class="legal">
          <span>© ${new Date().getFullYear()} ${c.company}</span>
          <span>Musterrechnung, kein Angebot und keine Steuerberatung.</span>
        </div>
      </div>`;
  }

  function renderStatement(root, scenario) {
    const deltaClass = scenario.deltaMonth > 0 ? "delta" : "delta flat";
    const deltaText = scenario.deltaLabel
      ? scenario.deltaLabel
      : scenario.kaufkraftBefore
        ? "vorher " +
          money(scenario.kaufkraftBefore) +
          " · " +
          signed(scenario.deltaMonth) +
          " im Monat · " +
          signed(scenario.deltaYear) +
          " im Jahr"
        : scenario.deltaMonth > 0
          ? signed(scenario.deltaMonth) + " Kaufkraft im Monat · " + signed(scenario.deltaYear) + " im Jahr"
          : "Vergleichsbasis der Musterrechnung";
    root.innerHTML = `
      <header>
        <div><strong>Beispielprofil: 3.500,00 € brutto</strong></div>
        <div>Steuerklasse 1 · kirchensteuerpflichtig</div>
      </header>
      <div class="switch" role="tablist" aria-label="Modell wählen">
        ${data.scenarios
          .map(
            (item) =>
              `<button type="button" role="tab" data-scenario="${item.id}" aria-selected="${
                item.id === scenario.id ? "true" : "false"
              }">${item.nav}</button>`
          )
          .join("")}
      </div>
      <div class="statement-body">
        <p class="kicker">${scenario.title}</p>
        <p class="kaufkraft">${money(scenario.kaufkraft)}</p>
        <p class="${deltaClass}">${deltaText}</p>
        <dl class="rows">
          ${scenario.rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
        </dl>
        <div class="reality">${scenario.reality}</div>
        ${scenario.review ? `<div class="review-flag">${scenario.review}</div>` : ""}
      </div>`;
    root.querySelectorAll("[data-scenario]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = scenarioById(button.dataset.scenario);
        renderStatement(root, next);
        document.dispatchEvent(new CustomEvent("salmax:scenario", { detail: next }));
      });
    });
  }

  const statement = document.getElementById("statement");
  if (statement) renderStatement(statement, scenarioById("allin"));

  const team = document.getElementById("team-calc");
  if (team) {
    let current = scenarioById("allin");
    let count = 20;
    const output = document.createElement("div");
    team.appendChild(output);

    function paint() {
      const month = count * current.deltaMonth;
      const year = count * current.deltaYear;
      output.innerHTML = `
        <div class="metrics">
          <div class="metric"><b>${signed(month)}</b><span>Mehr Kaufkraft im Team / Monat</span></div>
          <div class="metric"><b>${signed(year)}</b><span>Mehr Kaufkraft im Team / Jahr</span></div>
          <div class="metric"><b>${money(count * current.kaufkraft)}</b><span>Gesamte Kaufkraft im Team / Monat</span></div>
          <div class="metric"><b>kostenneutral</b><span>Arbeitgeberkosten inkl. laufender Betreuung</span></div>
        </div>
        <p class="fine">Beispielhafte Hochrechnung auf Basis des gewählten Musterprofils. Für Ihre reale Belegschaft berechnen wir jeden Mitarbeitenden individuell auf den Cent genau. <a href="musterrechnung.html">Individuelle Musterrechnung anfordern →</a></p>`;
    }

    const controls = document.createElement("div");
    controls.innerHTML = `
      <label class="field">
        <span>Mitarbeitende im Team: <output id="team-count">20</output></span>
        <input id="team-range" type="range" min="1" max="200" value="20">
      </label>`;
    team.insertBefore(controls, output);
    controls.querySelector("#team-range").addEventListener("input", (event) => {
      count = Number(event.target.value);
      controls.querySelector("#team-count").value = String(count);
      paint();
    });
    document.addEventListener("salmax:scenario", (event) => {
      current = event.detail;
      paint();
    });
    paint();
  }

  const benefits = window.SALMAX_BENEFITS || {};

  const homeIds = ["essenszuschuss", "papier", "karte", "oepnv", "telefon", "erholung", "bav", "fahrrad"];
  const tileLook = {
    essenszuschuss: ["assets/tile-essen.jpg", "wash-gold"],
    verpflegung: ["assets/tile-reise.jpg", "wash-clay"],
    papier: ["assets/tile-papier.jpg", "wash-gold"],
    oepnv: ["assets/tile-oepnv.jpg", "wash-blue"],
    deutschlandticket: ["assets/tile-ticket.jpg", "wash-ink"],
    entfernung: ["assets/tile-weg.jpg", "wash-gold"],
    fahrrad: ["assets/tile-rad.jpg", "wash-clay"],
    garage: ["assets/morning-commute.jpg", "wash-ink"],
    internet: ["assets/tile-internet.jpg", "wash-blue"],
    telefon: ["assets/tile-telefon.jpg", "wash-ink"],
    homeoffice: ["assets/tile-home.jpg", "wash-clay"],
    kita: ["assets/tile-kita.jpg", "wash-gold"],
    erholung: ["assets/tile-erholung.jpg", "wash-gold"],
    fitness: ["assets/tile-fitness.jpg", "wash-blue"],
    gesundheit: ["assets/tile-gesundheit.jpg", "wash-clay"],
    sachbezug: ["assets/tile-sach.jpg", "wash-ink"],
    karte: ["assets/tile-karte.jpg", "wash-blue"],
    anlass: ["assets/tile-anlass.jpg", "wash-gold"],
    bonus: ["assets/tile-bonus.jpg", "wash-clay"],
    fortbildung: ["assets/tile-fortbildung.jpg", "wash-blue"],
    bav: ["assets/tile-bav.jpg", "wash-ink"],
    bkv: ["assets/tile-bkv.jpg", "wash-gold"],
    extras: ["assets/tile-extras.jpg", "wash-clay"],
  };

  const tileBadges = {
    essenszuschuss: "Umwandlung möglich",
    papier: "Umwandlung möglich",
    telefon: "Umwandlung möglich",
    erholung: "Umwandlung möglich",
    bav: "Umwandlung möglich",
    fahrrad: "Umwandlung möglich",
    homeoffice: "Umwandlung möglich",
    karte: "Zusätzlich zum Lohn",
    oepnv: "Zusätzlich zum Lohn",
    entfernung: "Zusätzlich zum Lohn",
    internet: "Zusätzlich zum Lohn",
    kita: "Zusätzlich zum Lohn",
    gesundheit: "Zusätzlich zum Lohn",
    anlass: "Zusätzlich zum Lohn",
    bkv: "Zusätzlich zum Lohn",
    garage: "Umwandlung möglich",
    bonus: "Individuell",
    fortbildung: "Individuell",
    extras: "Individuell",
  };

  function tileHtml(id) {
    const item = benefits[id];
    if (!item) return "";
    const look = tileLook[id] || ["assets/tile-extras.jpg", "wash-clay"];
    const position = id === "karte" ? "center" : "center 30%";
    const badge = tileBadges[id] ? `<span class="tile-badge">${tileBadges[id]}</span>` : "";
    return `
      <a class="tile ${look[1]}" href="benefit.html?id=${id}" style="background-image:url('${look[0]}');background-position:${position}">
        ${badge}
        <span class="tile-icon">${item.icon}</span>
        <span class="tile-name">${lookupName(id)}</span>
        <span class="tile-more">
          <span class="tile-teaser">${item.teaser}</span>
          <span class="tile-cta">Ausführlich lesen</span>
        </span>
      </a>`;
  }

  document.querySelectorAll("[data-catalog]").forEach((root) => {
    const ids = root.dataset.catalog === "home"
      ? homeIds
      : data.catalog.flatMap((group) => group.items);
    root.innerHTML = `<div class="tile-grid">${ids.map(tileHtml).join("")}</div>`;
  });

  const articleRoot = document.getElementById("benefit-article");
  if (articleRoot) {
    const id = new URLSearchParams(location.search).get("id");
    const item = benefits[id];
    const group = data.catalog.find((entry) => entry.items.includes(id));
    if (!item || !group) {
      articleRoot.innerHTML = `
        <header class="page-hero"><div class="wrap">
          <p class="eyebrow">Benefits</p>
          <h1>Diesen Baustein gibt es so nicht.</h1>
          <p class="lead"><a href="benefits.html">Zur Übersicht</a></p>
        </div></header>`;
    } else {
      const heading = item.pageTitle || lookupName(id);
      document.title = heading + " | SalMax";
      const photo = (tileLook[id]?.[0] || "assets/detail-essen.jpg").replace("tile-", "detail-");
      const related = group.items
        .filter((other) => other !== id && benefits[other])
        .map((other) => tileHtml(other))
        .join("");
      const body = item.sections
        ? item.sections
            .map((section) => {
              const paras = (section.paragraphs || []).map((paragraph) => `<p>${paragraph}</p>`).join("");
              const list = section.bullets
                ? `<ul class="plain-list">${section.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>`
                : "";
              return `<h3>${section.h3}</h3>${paras}${list}`;
            })
            .join("") +
          `<ul class="plain-list">${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>` +
          `<p class="callout">${item.callout || item.caution}</p>`
        : `${item.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
              <ul class="plain-list">${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
              <p class="callout">${item.caution}</p>`;
      const aside = item.glance
        ? `<p class="index">Auf einen Blick</p>
              <ul class="glance">${item.glance
                .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
                .join("")}</ul>
              <p><a href="${item.glanceLink[0]}">${item.glanceLink[1]}</a></p>`
        : `<p class="index">Kontakt</p>
              <p><a href="tel:+4982120979627">+49 821 20 97 96 27</a></p>
              <p><a href="musterrechnung.html">Musterrechnung anfordern</a></p>`;
      articleRoot.innerHTML = `
        <header class="page-hero">
          <div class="wrap">
            <p class="eyebrow">${item.eyebrow || group.title}</p>
            <h1>${heading}</h1>
            <p class="lead">${item.lead || item.teaser}</p>
          </div>
        </header>
        <figure class="panorama">
          <img class="${id === "karte" ? "focus-karte" : ""}" src="${photo}" alt="${id === "karte" ? "SalMax-Musterkarte auf den Namen Max Mustermann" : ""}">
        </figure>
        <section class="section">
          <div class="wrap detail-layout">
            <article>
              ${body}
              <div class="btn-row">
                <a class="btn btn-primary" href="musterrechnung.html">Für unser Team berechnen</a>
                <a class="btn btn-ghost" href="index.html#benefits">Alle Benefits ansehen</a>
              </div>
            </article>
            <aside class="panel">
              ${aside}
            </aside>
          </div>
        </section>
        <section class="section section-soft">
          <div class="wrap">
            <h2>Weitere Bausteine</h2>
            <div class="tile-grid">${related}</div>
          </div>
        </section>`;
    }
  }

  function lookupName(id) {
    const names = {
      essenszuschuss: "Digitale Essensgutscheine",
      verpflegung: "Verpflegungsmehraufwand",
      papier: "Papier-Essenschecks",
      oepnv: "Jobticket und Deutschlandticket",
      deutschlandticket: "Deutschlandticket",
      entfernung: "Fahrtkostenzuschuss",
      fahrrad: "Fahrrad-Leasing",
      garage: "Garagenmiete",
      internet: "Internetpauschale",
      telefon: "Telefonkostenzuschuss",
      homeoffice: "Home-Office-Ausstattung",
      kita: "Kita-Zuschuss",
      erholung: "Erholungsbeihilfe",
      fitness: "Fitness",
      gesundheit: "Gesundheitsförderung",
      sachbezug: "50-€-Sachbezug",
      karte: "50-€-Sachbezugskarte",
      anlass: "Geschenke zum Anlass",
      bonus: "Bonus und Sonderzahlung",
      fortbildung: "Fortbildung",
      bav: "Betriebliche Altersvorsorge",
      bkv: "Betriebliche Krankenversicherung",
      extras: "Eigene Extras",
    };
    return names[id] || id;
  }

  document.querySelectorAll("[data-model-list]").forEach((root) => {
    root.innerHTML = data.scenarios
      .filter((item) => item.id !== "status")
      .map(
        (item) => `
        <article class="card" id="${item.id}">
          <p class="index">${item.nav}</p>
          <h3>${item.title}</h3>
          <p>${item.result}</p>
          <p><strong>${
            item.deltaMonth > 0
              ? signed(item.deltaMonth) + " Kaufkraft im Monat"
              : item.bavMonth > 0
                ? money(item.bavMonth) + " bAV bei gleicher Kaufkraft"
                : money(item.kaufkraft)
          }</strong></p>
          <p class="muted">${item.reality}</p>
          <p class="muted">${item.pension}</p>
          ${item.review ? `<p class="callout">${item.review}</p>` : ""}
        </article>`
      )
      .join("");
  });

  const form = document.getElementById("lead-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    const employees = form.querySelector("[name='employees']");
    const interest = form.querySelector("[name='interest']");
    if (params.get("mitarbeiter") && employees) employees.value = params.get("mitarbeiter");
    if (params.get("interesse") && interest) interest.value = params.get("interesse");
    if (params.get("nachricht") && form.elements.message) {
      form.elements.message.value = params.get("nachricht");
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const error = form.querySelector(".error");
      const required = ["name", "company", "email", "employees"];
      const missing = required.filter((name) => !form.elements[name].value.trim());
      if (missing.length) {
        error.textContent = "Bitte Name, Unternehmen, E-Mail und Mitarbeitendenzahl ausfüllen.";
        return;
      }
      const email = form.elements.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Bitte eine gültige E-Mail-Adresse eintragen.";
        return;
      }
      error.textContent = "";
      const payload = {
        name: form.elements.name.value.trim(),
        company: form.elements.company.value.trim(),
        role: form.elements.role.value,
        employees: form.elements.employees.value.trim(),
        email,
        phone: form.elements.phone.value.trim(),
        interest: form.elements.interest.value,
        message: form.elements.message.value.trim(),
      };
      const body = [
        `Name: ${payload.name}`,
        `Unternehmen: ${payload.company}`,
        `Rolle: ${payload.role}`,
        `Mitarbeitende: ${payload.employees}`,
        `E-Mail: ${payload.email}`,
        `Telefon: ${payload.phone || "—"}`,
        `Interesse: ${payload.interest}`,
        "",
        payload.message || "Bitte um eine Musterrechnung für unser Team.",
      ].join("\n");
      const mailto = `mailto:${data.contact.email}?subject=${encodeURIComponent(
        form.dataset.subject || "Gesprächsanfrage über den SalMax-Entwurf"
      )}&body=${encodeURIComponent(body)}`;
      form.hidden = true;
      const success = document.getElementById("form-success");
      success.hidden = false;
      success.querySelector("a").href = mailto;
    });
  }

  window.SalmaxUi = { money, signed, scenarioById };
})();
