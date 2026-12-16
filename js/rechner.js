(function () {
  const data = window.SALMAX;
  const ui = window.SalmaxUi;
  const form = document.getElementById("rechner");
  if (!form || !ui) return;

  const out = document.getElementById("rechner-out");
  const countInput = form.querySelector("#count");
  const countLabel = form.querySelector("#count-label");

  function selectedScenario() {
    const id = form.querySelector("input[name='scenario']:checked").value;
    return ui.scenarioById(id);
  }

  function paint() {
    const count = Number(countInput.value);
    countLabel.textContent = String(count);
    const scenario = selectedScenario();
    const bav = scenario.bavMonth > 0 && scenario.deltaMonth === 0;
    const month = bav ? count * scenario.bavMonth : count * scenario.deltaMonth;
    const year = bav ? count * scenario.bavMonth * 12 : count * scenario.deltaYear;
    const headline = bav ? ui.signed(month) : scenario.deltaMonth > 0 ? ui.signed(month) : ui.money(count * scenario.kaufkraft);
    const sub = bav
      ? "zusätzlicher bAV-Aufbau im Monat, Kaufkraft heute unverändert"
      : scenario.deltaMonth > 0
        ? "mehr Kaufkraft im Monat"
        : "Kaufkraft ohne Benefits";

    out.innerHTML = `
      <div class="result-hero">
        <div>
          <p class="index">${scenario.nav}</p>
          <strong>${headline}</strong>
          <p class="muted">${sub}</p>
        </div>
        <a class="btn btn-primary" href="kontakt.html?mitarbeiter=${count}&interesse=${encodeURIComponent(
          "Optimierung mit Musterrechnung"
        )}&nachricht=${encodeURIComponent(
          "Bitte um eine Rechnung für " + count + " Personen im Modell „" + scenario.title + "“."
        )}">Diese Rechnung besprechen</a>
      </div>
      <div class="metrics">
        <div class="metric"><b>${scenario.deltaMonth > 0 || bav ? ui.signed(year) : "—"}</b><span>${bav ? "bAV-Aufbau im Team / Jahr" : "mehr Kaufkraft im Team / Jahr"}</span></div>
        <div class="metric"><b>${ui.money(count * scenario.kaufkraft)}</b><span>Kaufkraft im Team</span></div>
        <div class="metric"><b>${ui.money(scenario.kaufkraft)}</b><span>Kaufkraft einer Person</span></div>
        <div class="metric"><b>${scenario.id === "status" ? "Ausgangslage" : "kostenneutral"}</b><span>Arbeitgeberkosten in diesem Beispiel</span></div>
      </div>
      <p>${scenario.reality}</p>
      <p class="muted">${scenario.pension ? scenario.pension + " " : ""}${scenario.employer}</p>
      <p class="fine">Jede der ${count} Personen entspricht der Musterrechnung: ${ui.money(
        data.profile.gross
      )} brutto, ${data.profile.taxClass}, ${data.profile.church}. Ab 1 Mitarbeiter. Das ist keine individuelle Steuerberechnung. Die Listenpreise stehen auf der Preisseite.</p>`;
  }

  form.addEventListener("input", paint);
  form.addEventListener("change", paint);
  paint();
})();
