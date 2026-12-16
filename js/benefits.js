(function () {
  const icon = (body) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

  const I = {
    meal: icon('<path d="M10 20h28M14 20c0 8 4 14 10 14s10-6 10-14"/><path d="M24 8v5M18 32v6M30 32v6M16 38h16"/><path d="M20 16c.6-2 1.6-3 4-3s3.4 1 4 3"/>'),
    road: icon('<path d="M8 38c3-10 7-16 16-16s13 6 16 16"/><path d="M18 38h12M24 22v6M20 28h8"/>'),
    ticket: icon('<path d="M8 16h32v6a4 4 0 0 0 0 8v6H8v-6a4 4 0 0 0 0-8z"/><path d="M20 16v20M18 24h-4"/>'),
    pin: icon('<path d="M24 42s10-9 10-18a10 10 0 1 0-20 0c0 9 10 18 10 18z"/><circle cx="24" cy="23" r="3.2"/><path d="M24 14v2"/>'),
    bike: icon('<circle cx="14" cy="33" r="6"/><circle cx="35" cy="33" r="6"/><path d="M14 33l6-12h8l7 12M20 21l4 12M26 21l2-5h6"/>'),
    wifi: icon('<path d="M8 18a22 22 0 0 1 32 0"/><path d="M14 24a14 14 0 0 1 20 0"/><path d="M19 30a7 7 0 0 1 10 0"/><circle cx="24" cy="36" r="1.8" fill="currentColor"/>'),
    phone: icon('<rect x="16" y="6" width="16" height="36" rx="3"/><path d="M22 36h4M21 10h6"/><circle cx="24" cy="32" r="1.2" fill="currentColor"/>'),
    home: icon('<path d="M8 22L24 8l16 14"/><path d="M12 20v18h10v-9h4v9h10V20"/><path d="M22 38v-8h4"/>'),
    child: icon('<circle cx="24" cy="15" r="6"/><path d="M12 38c2-7 6-10 12-10s10 3 12 10"/><path d="M18 22c-3 1-5 3-6 6M30 22c3 1 5 3 6 6"/>'),
    sun: icon('<circle cx="24" cy="24" r="7"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.5 3.5M33.5 33.5 37 37M37 11l-3.5 3.5M14.5 33.5 11 37"/>'),
    heart: icon('<path d="M24 40s-13-8-13-17a8 8 0 0 1 13-5 8 8 0 0 1 13 5c0 9-13 17-13 17z"/><path d="M18 22c1 3 3 5 6 6"/>'),
    card: icon('<rect x="6" y="12" width="36" height="24" rx="3"/><path d="M6 20h36"/><path d="M12 28h10M12 32h6"/><circle cx="34" cy="29" r="3"/>'),
    gift: icon('<rect x="8" y="20" width="32" height="20" rx="2"/><path d="M8 28h32M24 20v20"/><path d="M24 20c-4-7-12-6-12 0h12c4-7 12-6 12 0H24"/>'),
    bonus: icon('<path d="M24 6l4.2 9 9.8 1.2-7.2 6.6 1.8 9.6L24 27.6 15.4 32.4l1.8-9.6L10 16.2 19.8 15z"/><circle cx="24" cy="22" r="2" fill="currentColor" stroke="none"/>'),
    book: icon('<path d="M10 10h16a8 8 0 0 1 8 8v22H16a6 6 0 0 0-6 6z"/><path d="M10 10v28"/><path d="M18 18h10M18 24h8"/>'),
    shield: icon('<path d="M24 6l14 6v12c0 8-5.4 14-14 18-8.6-4-14-10-14-18V12z"/><path d="M18 24l4 4 8-9"/>'),
    plus: icon('<circle cx="24" cy="24" r="14"/><path d="M24 16v16M16 24h16"/>'),
    paper: icon('<path d="M14 6h14l10 10v26H14z"/><path d="M28 6v10h10"/><path d="M20 24h12M20 30h12M20 36h8"/>'),
  };

  window.SALMAX_BENEFITS = {
    essenszuschuss: {
      icon: I.meal,
      eyebrow: "Verpflegung & Alltag",
      pageTitle: "Digitale Essensgutscheine – flexibel im Alltag, einfach im Messenger.",
      lead: "Bis zu 7,67 € Zuschuss pro Arbeitstag für Supermarkt, Bäcker, Restaurant oder Lieferdienst – zweisprachig und ohne App-Zwang direkt im gewohnten Chat.",
      teaser: "Bis zu 7,67 € Zuschuss pro Arbeitstag für Supermarkt, Bäcker, Restaurant oder Lieferdienst – zweisprachig und ohne App-Zwang direkt im gewohnten Chat.",
      sections: [
        {
          h3: "Spürbarer Mehrwert – im gewohnten Messenger statt in einer Extra-App",
          paragraphs: [
            "Mit digitalen Essensgutscheinen unterstützen Sie Ihr Team genau dort, wo steigende Kosten im Alltag sofort spürbar sind: beim Mittagessen und beim Lebensmitteleinkauf. Ob beim Bäcker, im Supermarkt, in der Kantine oder beim Lieferdienst – Ihre Mitarbeitenden kaufen frei ein, fotografieren den Kassenbon und reichen ihn über unsere Lösung MealScan einfach per WhatsApp oder Telegram ein. Ein App-Download, eine Registrierung oder ein neues Passwort sind nicht nötig. Das System läuft von Haus aus auf Deutsch und Englisch, sodass auch internationale Teams ohne Schulung starten können; weitere Sprachen sowie zusätzliche Chat-Kanäle wie Microsoft Teams, Slack, Google Chat oder Threema richten wir bei Bedarf gerne gemeinsam ein.",
          ],
        },
        {
          h3: "Durchdachte Funktionen für den echten Arbeitsalltag",
          paragraphs: [
            "Wo herkömmliche Benefit-Apps im Alltag oft an starren Grenzen scheitern, löst MealScan typische Praxisprobleme direkt im Chat:",
          ],
          bullets: [
            "<strong>Gruppeneinkäufe & Sammelbestellungen aufteilen:</strong> Bestellt mittags eine Person für das Team bei Lieferando oder bringt für mehrere Kolleginnen und Kollegen etwas vom Bäcker mit, lässt sich der gemeinsame Sammelbeleg über MealScan fair auf alle Beteiligten aufteilen – die steuerliche Einordnung stimmen wir vorab sauber mit Ihrem Betriebsstättenfinanzamt ab.",
            "<strong>Automatisches Verschieben auf den nächsten Arbeitstag:</strong> Kauft jemand am Wochenende im Supermarkt für den nächsten Arbeitstag ein, verfällt der Zuschuss nicht und muss auch nicht manuell nachgetragen werden. MealScan ordnet zulässige Supermarktbelege nach hinterlegten Prüfregeln automatisch dem nächsten freien Arbeitstag zu, während Vorratskäufe für mehrere Arbeitstage auf einmal ausgeschlossen sind und Restaurantbelege strikt am Kaufdatum bleiben.",
          ],
        },
        {
          h3: "Zusätzlich zum Gehalt oder komplett kostenneutral",
          paragraphs: [
            "Sie entscheiden, wie Sie den Essenszuschuss einsetzen: als steuerbegünstigtes Extra zusätzlich zum Gehalt (bis zu 115,05 € monatlich über die 15-Tage-Pauschale) oder als kostenneutrale Gehaltsumwandlung. In unserem geprüften Musterprofil (3.500 € brutto, Steuerklasse 1) gewinnt der Mitarbeitende durch die Umwandlung jeden Monat +49,78 € mehr echte Kaufkraft – ohne dass Ihre Arbeitgeberkosten steigen.",
          ],
        },
        {
          h3: "Rechtssicherheit beim Vorratskauf & null Aufwand für die Lohnbuchhaltung",
          paragraphs: [
            "Im Hintergrund prüft MealScan jeden Beleg auf Einzelpositionsebene und berechnet die Pauschalsteuer auf den Cent genau – ab 12,24 € Belegwert entfällt sie sogar komplett auf 0,00 €. Da das Gesetz beim Thema ‚Vorratskauf‘ keine feste Mengengrenze vorgibt, stellen wir Ihnen die Vorlage für eine gebührenfreie Anrufungsauskunft nach § 42e EStG kostenlos zur Verfügung und hinterlegen die mit dem Finanzamt abgestimmten Prüfregeln direkt im System. Ihre Lohnbuchhaltung erhält am Monatsende lediglich eine fertige Buchungsdatei für DATEV oder Lexware. Zudem wird MealScan laufend weiterentwickelt: Fehlen in Ihrem Alltag bestimmte Prüfregeln, Sprachen, Kanäle oder Integrationen, setzen wir Kunden-Wünsche gezielt gemeinsam um.",
          ],
        },
      ],
      bullets: [
        "<strong>Kein App-Zwang & mehrsprachig:</strong> Sofort startklar auf Deutsch und Englisch in WhatsApp oder Telegram – auf Anfrage auch in weiteren Sprachen oder über MS Teams, Slack, Google Chat und Threema.",
        "<strong>Team- & alltagstauglich:</strong> Aufteilen von Sammelbestellungen (nach Abstimmung mit dem Finanzamt) sowie automatisches Verschieben zulässiger Wochenend-Einkäufe auf den nächsten Arbeitstag.",
        "<strong>Prüfungssicher inkl. § 42e-Vorlage:</strong> Kostenlose Vorlage für die Anrufungsauskunft, individuell hinterlegbare Prüfregeln, centgenaue Pauschalsteuer und fertiger Lohn-Export.",
        "<strong>Laufend weiterentwickelt:</strong> Automatische Anpassung an aktuelle Vorgaben und offenes Ohr für individuelle Feature-Wünsche aus Ihrer Praxis.",
      ],
      callout:
        "<strong>Praxis-Vorteil:</strong> Wer im Team lieber klassische Papiermarken ohne Smartphone nutzt, geht bei SalMax nicht leer aus. Mitarbeitende können jederzeit unkompliziert zwischen den digitalen Checks über MealScan und Papierchecks (Pluxee oder Edenred mit Direktversand nach Hause) wechseln.",
      glance: [
        ["Maximaler Zuschuss", "Bis zu 7,67 € pro Arbeitstag (2026)"],
        ["Einsatzmodell", "Zusätzlich zum Lohn oder Gehaltsumwandlung"],
        ["Kanäle", "WhatsApp & Telegram (optional MS Teams, Slack, Google Chat, Threema)"],
        ["Sprachen", "Deutsch & Englisch (weitere auf Anfrage)"],
        ["Rechtssicherheit", "Kostenlose § 42e-Vorlage & individuelle Prüfregeln"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
      ],
      glanceLink: ["preise.html", "Zu den Preisen & Konditionen →"],
    },
    verpflegung: {
      icon: I.meal,
      teaser: "Der Zuschuss für Dienstreisen. Ein eigener Topf, nicht derselbe wie das Mittagessen am Arbeitsplatz.",
      paragraphs: [
        "Wer auswärts übernachtet oder einen langen Einsatztag hat, hat einen anderen Anspruch als jemand, der in der Kantine sitzt. Der Verpflegungsmehraufwand folgt den Reisekostenregeln und wird als eigene Lohnart gebucht.",
        "SalMax trennt ihn vom Essenszuschuss am Arbeitsplatz. Sonst läuft ein Topf in den anderen, und bei der Prüfung ist unklar, welcher Euro wohin gehört.",
      ],
      bullets: ["Nur für beruflich veranlasste Abwesenheiten", "Höhe nach den jeweils gültigen Pauschalen", "Nachweis und Lohnart mit Ihrer Abrechnung abgestimmt"],
      caution: "Die Euro-Beträge der Pauschalen ändern sich. In der individuellen Musterrechnung setzen wir den Stand, der an dem Tag gilt, an dem wir rechnen.",
    },
    papier: {
      icon: I.paper,
      eyebrow: "Verpflegung & Alltag",
      pageTitle: "Papier-Essenschecks – der Klassiker, direkt nach Hause geliefert.",
      lead: "Beliebte Restaurant- und Einkaufsgutscheine von Pluxee oder Edenred – ohne Smartphone nutzbar und ganz ohne Verteilaufwand in Ihrem Betrieb.",
      teaser: "Beliebte Restaurant- und Einkaufsgutscheine von Pluxee oder Edenred – ohne Smartphone nutzbar und ganz ohne Verteilaufwand in Ihrem Betrieb.",
      sections: [
        {
          h3: "Ideal für Mitarbeitende, die kein Smartphone nutzen möchten",
          paragraphs: [
            "Nicht jeder im Team möchte Kassenbons fotografieren oder digitale Lösungen auf dem privaten Handy nutzen. Mit klassischen Papier-Essenschecks von Pluxee (ehemals Sodexo) oder Edenred holen Sie wirklich die gesamte Belegschaft ab. Die Gutscheine werden bei tausenden Akzeptanzpartnern wie Supermärkten, Bäckereien, Metzgereien und Restaurants direkt an der Kasse eingelöst – ohne Vorstrecken und ohne nachträgliche Belegeinreichung.",
          ],
        },
        {
          h3: "Kein Sammelpaket, kein Zählen, kein Verteilen im Büro",
          paragraphs: [
            "Bei einer klassischen Direktbestellung landen Papiergutscheine meist als großes Sammelpaket im Unternehmen und müssen von der Personalabteilung monatlich abgezählt, quittiert und persönlich verteilt werden. SalMax nimmt Ihnen diese Arbeit komplett ab: Wir versenden die Schecks jeden Monat einzeln per Post direkt an die Privatadresse Ihrer Mitarbeitenden – ideal auch bei Schichtarbeit, Außendienst, Homeoffice oder mehreren Standorten.",
          ],
        },
        {
          h3: "Volle Wahlfreiheit unter einem Dach",
          paragraphs: [
            "Steuerlich profitieren Sie von denselben Vorteilen wie beim digitalen Essenszuschuss – sowohl zusätzlich zum Gehalt als auch über eine kostenneutrale Gehaltsumwandlung. In Ihrem Betrieb können Papierchecks und digitale Gutscheine (MealScan) problemlos parallel laufen; ein Wechsel zwischen beiden Varianten ist jederzeit möglich.",
          ],
        },
      ],
      bullets: [
        "<strong>Direktversand an die Privatadresse:</strong> Kein Sortieren und Austeilen von Gutscheinheften in Ihrer Firma.",
        "<strong>Keine Technik-Hürde:</strong> Direkt an der Kasse einlösbar – ohne Smartphone, ohne Login und ohne Belegfoto.",
        "<strong>Maximale Flexibilität:</strong> Freie Wahl und einfacher Wechsel zwischen Pluxee, Edenred und digitalen Checks.",
      ],
      callout:
        "<strong>Praxis-Vorteil:</strong> Gerade in gemischten Betrieben aus Produktion, Handwerk, Logistik und Verwaltung sorgt die freie Wahl zwischen Papiercheck und Messenger-Lösung für höchste Akzeptanz – während Ihre Lohnbuchhaltung weiterhin nur eine konsolidierte Monatsliste erhält.",
      glance: [
        ["Maximaler Zuschuss", "Bis zu 7,67 € pro Arbeitstag (2026)"],
        ["Einsatzmodell", "Zusätzlich zum Lohn oder Gehaltsumwandlung"],
        ["Partner zur Wahl", "Pluxee (Sodexo) oder Edenred"],
        ["Zustellung", "Monatlicher Einzelversand nach Hause"],
        ["Kombinierbarkeit", "Parallel zu MealScan & 50-€-Sachbezugskarte nutzbar"],
      ],
      glanceLink: ["preise.html", "Zu den Preisen & Konditionen →"],
    },
    oepnv: {
      icon: I.ticket,
      eyebrow: "Mobilität & Arbeitsweg",
      pageTitle: "Jobticket & Deutschlandticket – steuerfrei mobil in Bus und Bahn.",
      lead: "Unterstützen Sie den täglichen Arbeitsweg zu 100 % steuer- und sozialversicherungsfrei – ohne Ihr monatliches 50-€-Sachbezugsbudget anzutasten.",
      teaser: "Unterstützen Sie den täglichen Arbeitsweg zu 100 % steuer- und sozialversicherungsfrei – ohne Ihr monatliches 50-€-Sachbezugsbudget anzutasten.",
      sections: [
        {
          h3: "Spürbare Entlastung für Pendler – beruflich wie privat",
          paragraphs: [
            "Ein fester Zuschuss für den öffentlichen Nahverkehr oder das Deutschlandticket senkt die monatlichen Fixkosten Ihrer Mitarbeitenden sofort – und gilt nicht nur für den Arbeitsweg, sondern bundesweit auch in der Freizeit. Steuert der Arbeitgeber mindestens 25 % zum Deutschlandticket bei, greift zudem der zusätzliche Jobticket-Rabatt, wodurch das Abonnement insgesamt noch günstiger wird.",
          ],
        },
        {
          h3: "100 % abgabenfrei – und die 50-€-Sachbezugskarte bleibt unberührt",
          paragraphs: [
            "Wird der Zuschuss zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt, ist er nach § 3 Nr. 15 EStG vollständig steuer- und sozialversicherungsfrei. Ein häufiger Fehler in der Praxis: Manche Unternehmen rechnen Fahrkarten über die allgemeine 50-€-Sachbezugsfreigrenze ab und blockieren damit andere Benefits. SalMax richtet das Jobticket sauber über seine eigene gesetzliche Steuerbefreiung ein – so bleibt Ihre 50-€-Sachbezugskarte in voller Höhe für weitere Extras frei.",
          ],
        },
        {
          h3: "Reibungslose Abwicklung bei Ein- und Austritten",
          paragraphs: [
            "Wir liefern die passende arbeitsrechtliche Zusatzvereinbarung auf Knopfdruck und übergeben die Beträge sauber nach Lohnarten getrennt an Ihre Steuerkanzlei. Neueintritte, Tarifänderungen oder Austritte lassen sich monatlich flexibel berücksichtigen.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % steuer- & SV-frei:</strong> Voller Netto-Vorteil ohne Abzüge bei Gewährung zusätzlich zum Gehalt (§ 3 Nr. 15 EStG).",
        "<strong>50-€-Freigrenze bleibt frei:</strong> Uneingeschränkt kombinierbar mit der 50-€-Sachbezugskarte und Essensgutscheinen.",
        "<strong>Freizeitnutzung inklusive:</strong> Bundesweit gültig in allen Bussen und Bahnen des Nah- und Regionalverkehrs.",
      ],
      callout:
        "<strong>Gut zu wissen:</strong> Falls kein zusätzlicher Arbeitgeberzuschuss geplant ist, lässt sich der Nahverkehrszuschuss alternativ auch mit 25 % Pauschalsteuer (sozialversicherungsfrei nach § 40 Abs. 2 Satz 2 Nr. 2 EStG) über eine Gehaltsumwandlung abbilden. Wir rechnen vorab durch, welches Modell besser zu Ihrem Unternehmen passt.",
      glance: [
        ["Steuervorteil", "100 % steuer- & SV-frei (§ 3 Nr. 15 EStG)"],
        ["Einsatzmodell", "Zusätzlich zum Lohn (optional pauschal per Umwandlung)"],
        ["Gültigkeit", "Regionaler ÖPNV & Deutschlandticket"],
        ["50-€-Sachbezug", "Bleibt zu 100 % separat erhalten"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
    },
    deutschlandticket: {
      icon: I.ticket,
      teaser: "Das eine Ticket für den Nahverkehr, als fester Baustein statt als Spesenbeleg jedes Monat.",
      paragraphs: [
        "Wenn das Deutschlandticket ohnehin das Verkehrsmittel ist, lohnt ein fester Zuschuss mehr als ein Stapel Einzelfahrscheine. Der Betrag ist planbar, für Sie und für die Person.",
        "Die steuerliche Einordnung folgt den Regeln zum Jobticket. Wir setzen die Lohnart so, dass sie nicht versehentlich im 50-€-Sachbezug landet.",
      ],
      bullets: ["Ein Betrag, ein Monat, eine Lohnart", "Für Menschen, die das Ticket wirklich nutzen", "Änderungen zum Ein- und Austritt"],
      caution: "Der Verkaufspreis des Tickets ändert sich politisch. Der Zuschuss, den Sie zusagen, sollte eine Obergrenze haben.",
    },
    entfernung: {
      icon: I.pin,
      eyebrow: "Mobilität & Arbeitsweg",
      pageTitle: "Fahrtkostenzuschuss – mehr Netto für den täglichen Arbeitsweg.",
      lead: "Bezuschussen Sie die Pendelstrecke Ihrer Mitarbeitenden pauschal versteuert und komplett sozialversicherungsfrei – oft spürbar lukrativer als der Abzug über die Steuererklärung.",
      teaser: "Bezuschussen Sie die Pendelstrecke Ihrer Mitarbeitenden pauschal versteuert und komplett sozialversicherungsfrei – oft spürbar lukrativer als der Abzug über die Steuererklärung.",
      sections: [
        {
          h3: "Warum sich der Zuschuss über die Lohnabrechnung oft deutlich mehr lohnt",
          paragraphs: [
            "Viele Mitarbeitende glauben, sie bekämen ihre Fahrtkosten ohnehin über die jährliche Einkommensteuererklärung zurück. In der Praxis verpufft die Entfernungspauschale dort jedoch häufig: Jeder Arbeitnehmer erhält automatisch den gesetzlichen Arbeitnehmer-Pauschbetrag von 1.230 € im Jahr. Wer mit seinem Arbeitsweg und weiteren Werbungskosten diese Grenze nicht überschreitet, spart über die Steuererklärung keinen einzigen Cent extra. Genau hier punktet der Fahrtkostenzuschuss über die Lohnabrechnung: Das Geld kommt sofort jeden Monat als echtes Netto auf dem Konto an – selbst bei kürzeren und mittleren Arbeitswegen.",
          ],
        },
        {
          h3: "15 % Pauschalsteuer, 0 % Sozialabgaben",
          paragraphs: [
            "Über § 40 Abs. 2 Satz 2 EStG können Sie als Arbeitgeber die Fahrten zwischen Wohnung und erster Tätigkeitsstätte bis zur Höhe der gesetzlichen Entfernungspauschale zusätzlich zum geschuldeten Arbeitslohn bezuschussen. Der Betrag wird pauschal mit 15 % Lohnsteuer (zzgl. Solidaritätszuschlag und ggf. Kirchensteuer) versteuert und bleibt vollständig sozialversicherungsfrei. Gegenüber einer regulären Brutto-Gehaltserhöhung sparen Sie spürbar Lohnnebenkosten – und Ihr Team hat Monat für Monat mehr in der Tasche.",
          ],
        },
        {
          h3: "Individuelle Prüfung statt Gießkanne",
          paragraphs: [
            "Weil der pauschal versteuerte Fahrtkostenzuschuss auf die Entfernungspauschale in der Einkommensteuererklärung angerechnet wird, lohnt er sich nicht für jeden Pendler im gleichen Maß. SalMax prüft für Ihre Mitarbeitenden individuell, ob der direkte Zuschuss über die Lohnabrechnung oder der Weg über die Steuererklärung unterm Strich vorteilhafter ist. Zudem dokumentieren wir die tatsächliche Entfernung sowie die Arbeitstage sauber und liefern Ihrer Lohnbuchhaltung die fertigen Werte – flexibel anpassbar bei Umzug oder veränderten Homeoffice-Tagen.",
          ],
        },
      ],
      bullets: [
        "<strong>Sofortiges Netto-Plus:</strong> Besonders stark für Mitarbeitende, die in der Steuererklärung unter dem Arbeitnehmer-Pauschbetrag (1.230 €) bleiben.",
        "<strong>Sozialversicherungsfrei für beide Seiten:</strong> Nur 15 % Pauschalsteuer für den Arbeitgeber – deutlich günstiger als eine Brutto-Erhöhung.",
        "<strong>Individuell von SalMax geprüft:</strong> Wir klären vorab transparent, für wen sich der Baustein rechnet, und liefern die komplette Dokumentation für das Lohnkonto.",
      ],
      callout:
        "<strong>Gut zu wissen:</strong> Der Fahrtkostenzuschuss für Pkw-Pendler und ein steuerfreies Jobticket für Bus und Bahn laufen über getrennte Regelungen. Auch Ihre monatliche 50-€-Sachbezugskarte bleibt vom Fahrtkostenzuschuss völlig unberührt.",
      glance: [
        ["Steuer & Abgaben", "15 % Pauschalsteuer (§ 40 Abs. 2 Satz 2 EStG), 100 % SV-frei"],
        ["Einsatzmodell", "Zusätzlich zum ohnehin geschuldeten Arbeitslohn"],
        ["Besonderer Vorteil", "Lohnt sich besonders unterhalb des 1.230-€-Pauschbetrags"],
        ["SalMax-Service", "Individuelle Vorab-Prüfung & fertige Dokumentation"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team prüfen lassen →"],
    },
    fahrrad: {
      icon: I.bike,
      eyebrow: "Mobilität & Gesundheit",
      pageTitle: "Dienstrad & Fahrrad-Leasing – ehrlich abgewogen, sauber umgesetzt.",
      lead: "Vom klassischen 36-Monats-Leasing bis zur direkten Übereignung mit Pauschalsteuer: Wir zeigen Ihnen offen Chancen, Risiken bei Kündigung und clevere Alternativen.",
      teaser: "Vom klassischen 36-Monats-Leasing bis zur direkten Übereignung mit Pauschalsteuer: Wir zeigen Ihnen offen Chancen, Risiken bei Kündigung und clevere Alternativen.",
      sections: [
        {
          h3: "Klassisches Fahrrad-Leasing: attraktiv, aber nicht ohne Haken",
          paragraphs: [
            "Ein hochwertiges E-Bike oder Fahrrad über den Arbeitgeber ist ein beliebter Benefit. Bei der klassischen Gehaltsumwandlung über einen Leasingpartner sinkt das zu versteuernde Brutto, während für die private Nutzung lediglich der geringe geldwerte Vorteil nach der 0,25-%-Regel angesetzt wird (bei Gewährung zusätzlich zum Lohn ist die Überlassung nach § 3 Nr. 37 EStG sogar komplett steuerfrei). So weit die Sonnenseite – doch für Arbeitgeber lohnt sich vor der Einführung ein nüchterner Blick auf die Vertragsbindung.",
          ],
        },
        {
          h3: "Was passiert eigentlich, wenn ein Mitarbeitender kündigt?",
          paragraphs: [
            "Ein wichtiger Punkt, der in Hochglanzbroschüren oft im Kleingedruckten verschwindet: Beim Fahrrad-Leasing ist immer das Unternehmen der Leasingnehmer über meist 36 Monate. Verlässt ein Mitarbeitender den Betrieb vorzeitig und möchte das Rad nicht weiterführen, bleibt der Vertrag zunächst bei Ihnen. In der Praxis gibt es dafür vier Wege: die Übernahme des Rads durch den neuen Arbeitgeber, der vorzeitige Kauf durch den ausscheidenden Mitarbeitenden, die Weitergabe an eine andere Person im Team oder die Rückabwicklung über eine spezielle Ausfallschutz-Versicherung des Leasinganbieters. Ohne saubere Nutzungsvereinbarung vorab drohen hier schnell Diskussionen und unerwartete Kosten.",
          ],
        },
        {
          h3: "Die oft übersehene Alternative: direkte Übereignung mit 25 % Pauschalsteuer",
          paragraphs: [
            "Es muss nicht immer ein mehrjähriger Leasingvertrag sein. Nach § 40 Abs. 2 Satz 1 Nr. 7 EStG kann der Arbeitgeber ein Fahrrad oder E-Bike auch direkt kaufen und dem Mitarbeitenden zusätzlich zum geschuldeten Arbeitslohn unentgeltlich oder verbilligt übereignen – pauschal versteuert mit 25 % und vollständig sozialversicherungsfrei. Der große Vorteil: Sie sparen sich die Leasingzinsen und Versicherungsaufschläge der Plattformen, das Rad gehört sofort dem Mitarbeitenden und im Falle einer Kündigung liegt kein laufender Leasingvertrag mehr auf Ihrem Tisch.",
          ],
        },
      ],
      bullets: [
        "<strong>Ehrliche Entscheidungsbasis:</strong> Wir vergleichen mit Ihnen offen, ob sich Leasing oder die direkte Übereignung mit Pauschalsteuer für Ihren Betrieb besser eignet.",
        "<strong>Kein Zins- & Kündigungsrisiko bei Übereignung:</strong> Beim Direktkauf mit 25 % Pauschalsteuer entfallen Leasingzinsen und 36-Monats-Bindungen komplett.",
        "<strong>Rechtssichere Umsetzung:</strong> Entscheiden Sie sich für Leasing, begleiten wir die Partnerwahl, klären die Austrittsregelung vorab und übergeben die sauberen Werte an Ihre Lohnbuchhaltung.",
      ],
      callout:
        "<strong>Unser Praxis-Tipp:</strong> Bevor Sie einen Rahmenvertrag mit einem Leasinganbieter unterschreiben, rechnen wir beide Varianten – Leasing mit Ausfallschutz vs. Direktübereignung nach § 40 Abs. 2 Satz 1 Nr. 7 EStG – transparent für Ihren Betrieb durch.",
      glance: [
        ["Variante 1 (Leasing)", "Umwandlung (0,25-%-Regel) oder steuerfrei zusätzlich (§ 3 Nr. 37 EStG)"],
        ["Variante 2 (Übereignung)", "Direktkauf ohne Leasingzinsen, 25 % Pauschalsteuer & SV-frei (§ 40 Abs. 2 Nr. 7 EStG)"],
        ["Wichtiger Prüfpunkt", "Klare Kündigungs- & Austrittsregelung vor Vertragsstart"],
        ["SalMax-Service", "Objektiver Vergleich, Vertragsvorbereitung & Lohn-Übergabe"],
      ],
      glanceLink: ["musterrechnung.html", "Varianten für uns durchrechnen →"],
    },
    garage: {
      icon: I.home,
      eyebrow: "Mobilität & Dienstwagen",
      pageTitle: "Garagenmiete – Stellplatzkosten für den Dienstwagen steuerfrei erstatten.",
      lead: "Ein gezielter Vorteil für Mitarbeitende mit Firmenwagen: Miete für eine angemietete Garage oder einen Stellplatz steuer- und sozialversicherungsfrei abbilden – auch per Gehaltsumwandlung.",
      teaser: "Ein gezielter Vorteil für Mitarbeitende mit Firmenwagen: Miete für eine angemietete Garage oder einen Stellplatz steuer- und sozialversicherungsfrei abbilden – auch per Gehaltsumwandlung.",
      sections: [
        {
          h3: "Für wen sich die Garagenmiete wirklich lohnt",
          paragraphs: [
            "Stellt ein Mitarbeitender seinen betrieblichen Dienstwagen sicher und geschützt in einer von ihm privat angemieteten Garage oder auf einem angemieteten Stellplatz ab, kann der Arbeitgeber diese Mietkosten nach § 3 Nr. 50 EStG (i. V. m. der ständigen BFH-Rechtsprechung) als steuer- und sozialversicherungsfreien Auslagenersatz erstatten. Der Baustein greift damit gezielt für Dienstwagenfahrer mit eigenem Miet-Stellplatz – und entlastet sie Monat für Monat spürbar im Netto.",
          ],
        },
        {
          h3: "Wichtige Unterscheidung: Miete ja, Eigentum lohnt sich meist nicht",
          paragraphs: [
            "Häufig kommt die Frage auf, ob der Betrieb auch eine Garage anmieten kann, die sich bereits im Eigentum des Mitarbeitenden befindet. In der Praxis lohnt sich das in aller Regel nicht: Vermietet der Mitarbeitende seine eigene Garage an die Firma, erzielt er dadurch steuerpflichtige Einkünfte aus Vermietung und Verpachtung und muss die Miete voll mit seinem persönlichen Einkommensteuersatz versteuern. Der echte steuerfreie Vorteil entsteht daher fast ausschließlich dann, wenn der Stellplatz von einem Dritten angemietet wird.",
          ],
        },
        {
          h3: "Gehaltsumwandlung möglich – Mietvertrag sauber geprüft",
          paragraphs: [
            "Da es sich bei der Erstattung einer angemieteten Dienstwagen-Garage um steuerfreien Auslagenersatz handelt, ist hier neben einer zusätzlichen Erstattung auch eine kostenneutrale Gehaltsumwandlung möglich. Damit bei einer Lohnsteuer-Außenprüfung alles unangreifbar bleibt, prüft SalMax vorab den bestehenden Mietvertrag, dokumentiert den betrieblichen Zusammenhang zum Dienstwagen und bereitet die saubere Zusatzvereinbarung samt eigener Lohnart für Ihre Lohnbuchhaltung vor.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % steuer- & SV-frei:</strong> Echter Auslagenersatz nach § 3 Nr. 50 EStG für angemietete Dienstwagen-Garagen und Stellplätze.",
        "<strong>Auch als Gehaltsumwandlung nutzbar:</strong> Kostenneutral für den Arbeitgeber umsetzbar – bei spürbar mehr Netto für den Dienstwagenfahrer.",
        "<strong>Prüfung durch SalMax inklusive:</strong> Wir sichten den Mietvertrag vorab, vermeiden die Eigentums-Steuerfalle und liefern die fertigen Unterlagen fürs Lohnkonto.",
      ],
      callout:
        "<strong>Gut zu wissen:</strong> Die Garagenmiete läuft vollständig getrennt von der 50-€-Sachbezugskarte und anderen Benefits. Besteht ein eigener Garagenmietvertrag oder ist der Stellplatz im Wohnungsmietvertrag konkret ausgewiesen, prüfen wir die Umsetzbarkeit gern für Sie.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei als Auslagenersatz (§ 3 Nr. 50 EStG)"],
        ["Voraussetzung", "Dienstwagen + von Dritten angemieteter Stellplatz / Garage"],
        ["Einsatzmodell", "Zusätzlich zum Lohn oder per Gehaltsumwandlung"],
        ["Wichtiger Hinweis", "Bei eigener Garage (Eigentum) steuerlich i. d. R. nicht sinnvoll"],
        ["SalMax-Service", "Prüfung des Mietvertrags, Vereinbarung & Lohn-Übergabe"],
      ],
      glanceLink: ["musterrechnung.html", "Mietvertrag unverbindlich prüfen lassen →"],
    },
    internet: {
      icon: I.wifi,
      eyebrow: "Arbeit & Zuhause",
      pageTitle: "Internetpauschale – bis zu 50 € monatlich pauschal versteuert und SV-frei.",
      lead: "Beteiligen Sie sich unkompliziert an den privaten Internetkosten Ihrer Mitarbeitenden – mit sauberer Dokumentation statt Prüfungsrisiko.",
      teaser: "Beteiligen Sie sich unkompliziert an den privaten Internetkosten Ihrer Mitarbeitenden – mit sauberer Dokumentation statt Prüfungsrisiko.",
      sections: [
        {
          h3: "Ein unkomplizierter Baustein für das gesamte Team",
          paragraphs: [
            "Nahezu jeder Haushalt zahlt heute laufende Gebühren für den privaten Internetanschluss – ob für DSL, Glasfaser, Kabel oder mobile Datentarife. Nach § 40 Abs. 2 Satz 1 Nr. 5 EStG können Sie sich als Arbeitgeber mit bis zu 50,00 € pro Monat an diesen Kosten beteiligen. Die Auszahlung erfolgt einfach über die reguläre Gehaltsabrechnung: Der Arbeitgeber übernimmt lediglich 25 % Pauschalsteuer (zzgl. Solidaritätszuschlag und ggf. Kirchensteuer), während der Betrag vollständig sozialversicherungsfrei bleibt. Ein fester Homeoffice-Arbeitsplatz ist dafür übrigens gar nicht zwingend erforderlich.",
          ],
        },
        {
          h3: "Warum einfaches Auszahlen bei der Lohnsteuerprüfung gefährlich wird",
          paragraphs: [
            "In der Praxis sieht man es leider oft: Ein Betrieb zahlt pauschal 50 € ‚Internetpauschale‘ an alle Mitarbeitenden aus – ohne Nachweis und ohne Erklärung im Lohnkonto. Bei der nächsten Lohnsteuer-Außenprüfung führt das regelmäßig zu empfindlichen Nachforderungen. Der Gesetzgeber verlangt nämlich, dass der Zuschuss die tatsächlich laufenden Internetkosten des Mitarbeitenden nicht übersteigt und diese Kosten sauber schriftlich erklärt und belegt sind. Genau hier unterstützt SalMax Sie: Wir holen die erforderlichen Erklärungen strukturiert ein, erstellen die passende Zusatzvereinbarung und sorgen für eine prüfungssichere Ablage fürs Lohnkonto.",
          ],
        },
        {
          h3: "Klar getrennt von der 50-€-Sachbezugskarte und vom Telefonzuschuss",
          paragraphs: [
            "Die Internetpauschale unterliegt dem gesetzlichen Zusätzlichkeitsgebot (§ 8 Abs. 4 EStG) – sie wird also zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt (ideal z. B. im Rahmen einer anstehenden Gehaltserhöhung) und eignet sich nicht für eine Gehaltsumwandlung. Wichtig für Ihre Übersicht: Sie hat eine eigene gesetzliche Grundlage und berührt weder Ihre 50-€-Sachbezugskarte noch den umwandlungsfähigen Telefonkostenzuschuss nach § 3 Nr. 45 EStG.",
          ],
        },
      ],
      bullets: [
        "<strong>Bis zu 50,00 € netto im Monat:</strong> Direkt auf dem Gehaltskonto, 100 % sozialversicherungsfrei und für fast jeden Mitarbeitenden nutzbar.",
        "<strong>Prüfungssichere Dokumentation durch SalMax:</strong> Fertige Mitarbeiter-Erklärungen und Zusatzvereinbarungen verhindern böse Überraschungen bei der Lohnsteuerprüfung.",
        "<strong>Volle Kombinierbarkeit:</strong> Läuft komplett separat neben der 50-€-Sachbezugskarte und Essensgutscheinen.",
      ],
      callout:
        "<strong>Praxis-Hinweis:</strong> Zahlt ein Mitarbeitender z. B. 39,99 € monatlich für seinen Internetanschluss, darf der pauschal versteuerte Zuschuss auch nur bis zu diesen 39,99 € gezahlt werden. Mit unseren Vorlagen erfassen Sie den exakten Betrag rechtssicher und ohne Papierchaos.",
      glance: [
        ["Maximaler Zuschuss", "Bis zu 50,00 € / Monat (max. in Höhe der tatsächlichen Kosten)"],
        ["Steuer & Abgaben", "25 % Pauschalsteuer (§ 40 Abs. 2 Nr. 5 EStG), 100 % SV-frei"],
        ["Einsatzmodell", "Zusätzlich zum ohnehin geschuldeten Arbeitslohn"],
        ["Prüfungssicherheit", "Mitarbeiter-Erklärung & Vereinbarung durch SalMax vorbereitet"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
    },
    telefon: {
      icon: I.phone,
      eyebrow: "Arbeit & Kommunikation",
      pageTitle: "Telefonkostenzuschuss – laufende Vertragskosten 100 % steuerfrei erstatten.",
      lead: "Betriebliches Endgerät stellen, privaten Mobilfunk- oder Festnetzvertrag steuerfrei erstatten – komplett sozialversicherungsfrei und auch per Gehaltsumwandlung möglich.",
      teaser: "Betriebliches Endgerät stellen, privaten Mobilfunk- oder Festnetzvertrag steuerfrei erstatten – komplett sozialversicherungsfrei und auch per Gehaltsumwandlung möglich.",
      sections: [
        {
          h3: "Wie der Baustein nach § 3 Nr. 45 EStG in der Praxis funktioniert",
          paragraphs: [
            "Stellt ein Unternehmen seinen Mitarbeitenden ein betriebliches Telekommunikationsgerät zur Verfügung – etwa ein Smartphone, Mobiltelefon oder Festnetzgerät –, schließt aber keinen eigenen Mobilfunk- oder Telefonvertrag dazu ab, eröffnet § 3 Nr. 45 EStG eine besonders elegante Lösung: Der Mitarbeitende schließt den passenden Tarif selbst ab oder nutzt seinen laufenden Vertrag weiter, und der Arbeitgeber erstattet die laufenden Vertragskosten zu 100 % steuer- und sozialversicherungsfrei. Entscheidend ist dabei nicht, wer Vertragspartner des Mobilfunkanbieters ist, sondern allein, dass das Endgerät ein betriebliches Gerät des Arbeitgebers ist.",
          ],
        },
        {
          h3: "Als kostenneutrale Gehaltsumwandlung oder zusätzlich zum Gehalt",
          paragraphs: [
            "Ein enormer Vorteil gegenüber vielen anderen Benefits: Für § 3 Nr. 45 EStG gilt kein gesetzliches Zusätzlichkeitsgebot. Solange die private Nutzung nicht bereits zuvor unentgeltlich gewährt wurde, lässt sich der Telefonkostenzuschuss problemlos im Rahmen einer kostenneutralen Gehaltsumwandlung einsetzen – genauso wie in unserem All-In-Musterbeispiel (mit 60,00 € monatlich in Kombination mit Essenszuschuss und Erholungsbeihilfe). Die private Mitnutzung des Geräts bleibt dabei komplett steuerfrei, ohne dass Einzelverbindungsnachweise geprüft werden müssen.",
          ],
        },
        {
          h3: "Saubere Eigentums- & Vertragsdokumentation entscheidet",
          paragraphs: [
            "Nach Auffassung der Finanzverwaltung liegt ein betriebliches Telekommunikationsgerät nur dann vor, wenn der Mitarbeitende nicht wirtschaftlicher Eigentümer des Geräts ist. Genau deshalb ist eine saubere vertragliche Grundlage entscheidend: SalMax erstellt die rechtssichere Überlassungs- und Umwandlungsvereinbarung auf Knopfdruck, prüft die Abläufe für Ihre Lohnbuchhaltung und sorgt dafür, dass der Baustein sauber getrennt von der 50-€-Sachbezugskarte und der Internetpauschale abgerechnet wird.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % steuer- & SV-frei:</strong> Keine Pauschalsteuer, keine Sozialabgaben – der volle Erstattungsbetrag kommt direkt beim Mitarbeitenden an (§ 3 Nr. 45 EStG).",
        "<strong>Gehaltsumwandlung möglich:</strong> Einer der stärksten Bausteine für kostenneutrale Nettolohnoptimierung ohne Arbeitgebermehrkosten.",
        "<strong>Kein Aufwand mit Firmenverträgen:</strong> Sie stellen lediglich das betriebliche Endgerät – den passenden Tarif wählt jeder Mitarbeitende selbst.",
      ],
      callout:
        "<strong>Wichtig für die Umsetzung:</strong> Das wirtschaftliche Eigentum am Endgerät muss zwingend beim Arbeitgeber liegen. Mit den fertigen Überlassungsverträgen und Berechnungen von SalMax setzen Sie das Modell von Anfang an prüfungssicher auf.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei (§ 3 Nr. 45 EStG)"],
        ["Einsatzmodell", "Zusätzlich zum Lohn oder per Gehaltsumwandlung"],
        ["Voraussetzung", "Betriebliches Endgerät des Arbeitgebers (ohne Arbeitgeber-Tarif)"],
        ["Kombinierbarkeit", "Ideal kombinierbar mit Essenszuschuss & Erholungsbeihilfe"],
        ["SalMax-Service", "Fertige Überlassungs- & Umwandlungsverträge auf Knopfdruck"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
    },
    homeoffice: {
      icon: I.home,
      teaser: "Bildschirm, Stuhl, Werkzeug. Als Sache, die bleibt, nicht als Barausgleich für das Arbeitszimmer.",
      paragraphs: [
        "Ausstattung für den Arbeitsplatz zu Hause wirkt, wenn sie dem Arbeiten dient und nicht als verstecktes Gehalt ausgezahlt wird. Ob das Gerät dem Betrieb gehört und nur überlassen wird, oder ob ein Zuschuss fließt, ändert die Steuer.",
        "SalMax legt mit Ihnen fest, welcher Weg zu Ihrem Bestand passt, und schreibt auf, was bei Rückgabe und Austritt passiert.",
      ],
      bullets: ["Sache statt Bargeld", "Inventar oder Zuschuss, nicht beides für denselben Stuhl", "Rückgabe ist Teil der Vereinbarung"],
      caution: "Die Homeoffice-Pauschale in der Steuererklärung der Person ist etwas anderes. Die ersetzen wir nicht.",
    },
    kita: {
      icon: I.child,
      teaser: "Zuschuss zur Betreuung nicht schulpflichtiger Kinder. Im gesetzlichen Rahmen einer der klarsten Bausteine.",
      paragraphs: [
        "Kita, Krippe und vergleichbare Betreuung lassen sich bezuschussen, ohne den Betrag in Steuer und Sozialversicherung zu schicken, wenn die gesetzlichen Voraussetzungen stehen. Der Klassiker: nicht schulpflichtige Kinder, Zahlung an die Einrichtung oder Erstattung gegen Nachweis, zusätzlich zum geschuldeten Lohn.",
        "Für Eltern ist das oft mehr wert als eine kleine Bruttoerhöhung, weil der Betrag die Rechnung senkt, die jeden Monat kommt.",
      ],
      bullets: ["Nachweis der Einrichtung", "Nicht für den Nachhilfeunterricht eines Schulkinds", "Höhe legen Sie pro Kind fest"],
      caution: "Bar auf die Hand ohne Beleg ist kein Kita-Zuschuss. Der Weg muss zum Nachweis passen.",
    },
    erholung: {
      icon: I.sun,
      teaser: "156 € für die Person, 104 € für den Ehepartner, 52 € je Kind. Pauschalsteuer beim Arbeitgeber.",
      paragraphs: [
        "Die Erholungsbeihilfe nach § 40 Abs. 2 Nr. 3 EStG ist ein Jahresbaustein. In der Musterrechnung sind das 156 € im Jahr für die Person selbst, also 13 € im Monat. Für den Ehepartner kommen 104 € dazu, für jedes Kind 52 €.",
        "Sie wird pauschal versteuert. In der Musterrechnung ist sie der kleinste der drei Bausteine und trotzdem der, den Familien spüren, wenn der Urlaub teuer wird.",
      ],
      bullets: ["Einmal im Jahr, nicht zwölf versteckte Monatszahlungen", "Zweck ist Erholung, nicht der Wocheneinkauf", "Pauschalsteuer beim Arbeitgeber"],
      caution: "Wird die Beihilfe in bar ohne den Erholungszweck gezahlt, trägt die Begünstigung nicht. Der Weg über die Karte oder einen Nachweis hält das auseinander.",
    },
    fitness: {
      icon: I.heart,
      teaser: "Studio oder Kurs. Entweder im 50-€-Sachbezug oder als eigene Gesundheitsleistung, nicht in beiden zugleich.",
      paragraphs: [
        "Ein Fitnessstudio-Gutschein landet oft im monatlichen 50-€-Sachbezug. Ein zertifizierter Präventionskurs kann daneben stehen, wenn er die Voraussetzungen der Gesundheitsförderung erfüllt. Beides gleichzeitig für denselben Euro geht nicht.",
        "Wir fragen zuerst, was das Team wirklich nutzt. Ein Studio, das niemand betritt, ist ein teurer Satz im Benefits-PDF.",
      ],
      bullets: ["Nutzung vor Angebot", "50-€-Topf oder Gesundheitsförderung, sauber getrennt", "Anbieter wechselbar"],
      caution: "Der 50-€-Sachbezug ist eine Freigrenze. Ein Euro darüber macht den ganzen Monat steuerpflichtig.",
    },
    gesundheit: {
      icon: I.heart,
      teaser: "Prävention, die als solche anerkannt ist. Ein eigener Jahresrahmen, nicht der Obstkorb.",
      paragraphs: [
        "Maßnahmen, die Krankheit vorbeugen und die Voraussetzungen der Gesundheitsförderung erfüllen, können außerhalb des 50-€-Sachbezugs laufen. Der übliche Jahresrahmen dafür liegt bei 600 €, sofern Kurs und Träger passen.",
        "SalMax prüft mit Ihnen, ob ein Angebot in diesen Rahmen fällt oder nur ein netter Gutschein ist. Der Unterschied entscheidet, ob der 50-€-Topf frei bleibt.",
      ],
      bullets: ["Zertifizierung ist die Voraussetzung, nicht der gute Wille", "Jahresrahmen, nicht monatlich stapelbar in den Sachbezug", "Dokumentation für die Lohnabrechnung"],
      caution: "Massage beim beliebigen Anbieter und ein anerkannter Präventionskurs sind nicht dasselbe. Wir schreiben auf, was gilt.",
    },
    sachbezug: {
      icon: I.card,
      teaser: "Bis 50 € im Monat, zusätzlich zum Lohn. Ein Cent darüber, und der ganze Monat wird steuerpflichtig.",
      paragraphs: [
        "Der 50-€-Sachbezug ist eine Freigrenze, kein Freibetrag. Er muss zusätzlich zum ohnehin geschuldeten Arbeitslohn fließen. Seit 2020 ist die Gehaltsumwandlung dafür nicht der Weg. Karte oder Gutschein dürfen nicht in Bargeld getauscht werden und müssen zum begrenzten Kreis von Akzeptanzstellen passen.",
        "Der Arbeitgeber darf den Betrag nicht ansparen und im Dezember nachschieben. Zufluss ist der Monat, für den er gedacht ist. Die Person darf das Guthaben danach liegen lassen.",
      ],
      bullets: ["50 €, nicht 50,01 €", "Zusätzlich zum Lohn, nicht aus dem Brutto getauscht", "Jeden Monat neu, nicht als Jahrespaket"],
      caution: "Essenszuschuss, Telefonkostenzuschuss und der 50-€-Sachbezug haben getrennte Regeln. In einen Topf geschüttet, kippt oft genau dieser hier.",
    },
    karte: {
      icon: I.card,
      teaser: "Bis 50 € im Monat, zusätzlich zum Lohn. ZAG-konform. Keine Gehaltsumwandlung.",
      paragraphs: [
        "Die 50-€-Sachbezugskarte bündelt den monatlichen Sachbezug nach § 8 Abs. 2 Satz 11 EStG. Es gilt das Zusätzlichkeitsgebot nach § 8 Abs. 4 EStG: der Betrag kommt zusätzlich zum geschuldeten Lohn, nicht aus einer Umwandlung. Ein Cent über 50 € macht den ganzen Monat steuer- und sozialversicherungspflichtig.",
        "Die Karte ist ZAG-konform und wird wie eine Prepaid-Karte eingesetzt. Sie ist nicht der Essensgutschein. Essen läuft digital über MealScan oder als Papiercheck, mit eigener Lohnart.",
        "Auf dieselbe Karte können weitere Sachbezüge, die zusätzlich zum Lohn gewährt werden: bis 60 € zum persönlichen Anlass und Sonderzahlungen im dafür vorgesehenen Rahmen. Die Internetpauschale läuft dagegen als eigener Baustein über die Lohnabrechnung – nicht über die Karte.",
      ],
      bullets: ["Zusätzlich zum Lohn, nicht aus dem Brutto getauscht", "50 € Freigrenze, nicht 50,01 €", "Getrennt von Essensgutscheinen"],
      caution: "Essenszuschuss, Telefonkostenzuschuss und die 50-€-Sachbezugskarte haben getrennte Regeln. In einen Topf geschüttet, kippt oft genau diese Freigrenze.",
    },
    anlass: {
      icon: I.gift,
      teaser: "Bis 60 € zu Geburtstag, Hochzeit oder Geburt eines Kindes. Die Betriebsfeier hat einen anderen Topf.",
      paragraphs: [
        "Geschenke zu einem persönlichen Anlass können bis 60 € steuerfrei bleiben. Der Anlass gehört der Person, nicht dem Betrieb. Weihnachtsfeier, Sommerfest und das Geschenk an alle zum Jahresende folgen anderen Regeln und werden hier nicht mitgezählt.",
        "Auf der Karte ist der Anlass ein eigener Ladeposten. So bleibt sichtbar, dass er nicht in die monatlichen 50 € rutscht.",
      ],
      bullets: ["Persönlicher Anlass, dokumentiert", "60 € Freigrenze", "Getrennt vom monatlichen Sachbezug"],
      caution: "Ein Gutschein an alle zum Firmenjubiläum ist kein persönlicher Anlass.",
    },
    bonus: {
      icon: I.bonus,
      teaser: "Sonderzahlung bis 10.000 €, von uns mit 30 % Pauschalsteuer dargestellt, statt als volles Brutto.",
      paragraphs: [
        "Wenn eine Prämie ohnehin gezahlt wird, kommt als Brutto oft nur ein Teil an. Als pauschal besteuerte Sachzuwendung kann mehr bei der Person bleiben, und die Lohnnebenkosten sehen anders aus. Auf der Karte liegt die Obergrenze bei 10.000 €, der von uns genannte Pauschalsatz bei 30 %.",
        "Ob eine konkrete Prämie diesen Weg gehen darf, hängt an Anlass, Empfängerkreis und dem, was die Kanzlei schon gebucht hat. Das ist ein Fall für die Rechnung, nicht für einen Schalter auf der Website.",
      ],
      bullets: ["Obergrenze 10.000 € auf der Karte", "Pauschalsteuer beim Arbeitgeber", "Nicht jede Prämie ist eine Sachzuwendung"],
      caution: "Eine Zusage „30 % auf alles“ geben wir nicht. Der Satz gilt für den Weg, den die Karte vorsieht, und wird vor der Auszahlung geprüft.",
    },
    fortbildung: {
      icon: I.book,
      teaser: "Kurs, Prüfung, Fachbuch. Steuerlich ruhig, wenn der Betrieb ein eigenes Interesse daran hat.",
      paragraphs: [
        "Bildung, die der Arbeit dient, kann der Betrieb tragen, ohne sie als Gehalt zu versteuern. Entscheidend ist das eigenbetriebliche Interesse, nicht der Wunsch nach einem privaten Hobbykurs.",
        "SalMax sortiert mit Ihnen, was Ausbildung ist und was in den 50-€-Sachbezug gehört. Ein Sprachkurs fürs Auslandsteam und ein Kochkurs am Wochenende sind nicht derselbe Beleg.",
      ],
      bullets: ["Rechnung auf den Betrieb oder Erstattung gegen Beleg", "Bezug zur Tätigkeit kurz begründet", "Nicht das Privatvergnügen mit Firmenlogo"],
      caution: "Was die Person in der eigenen Steuererklärung als Werbungskosten ansetzt, darf nicht noch einmal als Zuschuss laufen.",
    },
    bav: {
      icon: I.shield,
      teaser: "Null-Euro-Rente: gleiche Kaufkraft heute, 120 € im Monat zusätzlich in die bAV.",
      paragraphs: [
        "In der Musterrechnung bleiben Netto auf dem Konto (2.129,22 €) und Essenszuschuss (92,04 €) zusammen bei 2.221,26 € Kaufkraft. Das ist der Gleichstand mit dem unoptimierten Gehalt. Zusätzlich fließen 120,00 € im Monat in die betriebliche Altersvorsorge, 1.440 € im Jahr.",
        "Der gesetzliche Rentenanspruch sinkt in diesem Beispiel um etwa 1,80 € im Jahr. Den Vertrag schließt der Vorsorgepartner. SalMax ist nicht der Versicherer und erstellt die Zusatzvereinbarung auf Knopfdruck.",
      ],
      bullets: ["Kaufkraft heute unverändert", "120 € bAV im Monat in der Musterrechnung", "Austritt und Unverfallbarkeit gehören ins Gespräch"],
      caution: "Eine andere Steuerklasse verändert die Zahl. Die 120 € gelten für dieses eine Profil, 3.500 € brutto, Steuerklasse 1, kirchensteuerpflichtig.",
    },
    bkv: {
      icon: I.shield,
      teaser: "Zusatzschutz neben der gesetzlichen Kasse. Der Vertrag kommt vom Versicherer, die Lohnart von uns.",
      paragraphs: [
        "Eine betriebliche Krankenversicherung ergänzt, was die gesetzliche Kasse nicht trägt. Ob der Beitrag als Sachbezug, als Pauschale oder anders läuft, hängt am Tarif und daran, ob alle oder nur ein Teil der Belegschaft dabei sind.",
        "SalMax verkauft auf dieser Seite keinen Tarif. Wir setzen den Baustein so in die Abrechnung, dass er nicht versehentlich den 50-€-Sachbezug oder die bAV zerlegt.",
      ],
      bullets: ["Versicherer bleibt der Vertragspartner", "Personenkreis vor dem Start festlegen", "Beitrag und Lohnart in einer Unterlage"],
      caution: "Ein Tarif, den nur die Geschäftsführung nutzt, ist oft anders zu bewerten als einer für die ganze Belegschaft.",
    },
    extras: {
      icon: I.plus,
      teaser: "Was Sie schon haben, bekommt denselben Weg in die Lohnabrechnung. Nichts wird neu erfunden, nur damit es auf der Liste steht.",
      paragraphs: [
        "Viele Betriebe haben schon ein Jobrad, eine Karte oder einen Zuschuss, der in einer Excel-Liste lebt. Der Nutzen von SalMax ist dann nicht ein zwanzigster Baustein, sondern dass Eintritt, Austritt und die Lohnart an einer Stelle zusammenlaufen.",
        "Im Gespräch legen wir die bestehenden Verträge neben die neuen. Was bleibt, bleibt. Was sich in die Struktur fügt, fügt sich. Was sich beißt, sagen wir vorher.",
      ],
      bullets: ["Bestehende Partner können bleiben", "Eine Übergabe an die Lohnbuchhaltung", "Keine Pflicht, den Katalog vollzumachen"],
      caution: "Zwei Anbieter für denselben Topf, etwa zwei Karten für die 50 €, sind der häufigste Fehler. Den streichen wir, bevor er in die Abrechnung kommt.",
    },
  };
})();
