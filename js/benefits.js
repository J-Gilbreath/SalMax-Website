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
      eyebrow: "Arbeit & Zuhause",
      pageTitle: "Home-Office-Ausstattung – ergonomisch arbeiten, steuerbegünstigt ausstatten.",
      lead: "Von Schreibtisch und Bürostuhl bis zu Monitor und Laptop: So statten Sie mobile Arbeitsplätze rechtssicher, steuerfrei oder pauschal versteuert aus.",
      teaser: "Von Schreibtisch und Bürostuhl bis zu Monitor und Laptop: So statten Sie mobile Arbeitsplätze rechtssicher, steuerfrei oder pauschal versteuert aus.",
      sections: [
        {
          h3: "Zwei steuerlich attraktive Wege für den Arbeitsplatz zu Hause",
          paragraphs: [
            "Ein gut ausgestatteter Arbeitsplatz im Homeoffice steigert die Zufriedenheit und schont die Gesundheit Ihrer Mitarbeitenden. Steuerlich stehen Ihnen dabei zwei saubere Wege offen: Entweder überlassen Sie betriebliche Arbeitsmittel – etwa einen ergonomischen Bürostuhl, Schreibtisch, Monitor oder ein Headset – im Eigentum Ihres Unternehmens vollständig steuer- und sozialversicherungsfrei. Bei betrieblichen IT- und Telekommunikationsgeräten (z. B. Laptop oder Tablet) ist nach § 3 Nr. 45 EStG sogar die private Mitnutzung komplett steuerfrei.",
          ],
        },
        {
          h3: "Alternative: Übereignung von IT-Technik mit 25 % Pauschalsteuer",
          paragraphs: [
            "Möchten Sie Ihren Mitarbeitenden Datenverarbeitungsgeräte wie Laptop, PC, Tablet oder passendes Zubehör direkt schenken oder stark verbilligt überlassen, greift § 40 Abs. 2 Satz 1 Nr. 5 EStG: Bei einer Übereignung zusätzlich zum ohnehin geschuldeten Arbeitslohn übernehmen Sie pauschal 25 % Lohnsteuer (zzgl. Solidaritätszuschlag und ggf. Kirchensteuer) – Sozialabgaben fallen nicht an. Das Gerät geht direkt ins Eigentum des Mitarbeitenden über.",
          ],
        },
        {
          h3: "Klare Vereinbarungen verhindern Streit bei Austritt",
          paragraphs: [
            "Entscheidend für jede Lohnsteuerprüfung ist die klare Trennung: Bleibt das Mobiliar im Firmeneigentum, gehört eine kurze Überlassungs- und Rückgaberegelung in die Personalakte; bei einer Übereignung oder einem Zuschuss müssen die Belege sauber dokumentiert sein. SalMax wählt gemeinsam mit Ihnen das passende Modell, erstellt die fertige Vereinbarung auf Knopfdruck und sorgt für eine saubere Abgrenzung zur privaten Homeoffice-Pauschale in der Einkommensteuererklärung.",
          ],
        },
      ],
      bullets: [
        "<strong>Steuerfreie Überlassung:</strong> Betriebliches Mobiliar und Arbeitsmittel ohne Lohnsteuer und Sozialabgaben bereitstellen.",
        "<strong>IT-Technik direkt übereignen:</strong> Laptops, Tablets und Zubehör pauschal mit 25 % versteuern und 100 % sozialversicherungsfrei übergeben.",
        "<strong>Rechtssichere Dokumentation:</strong> Klare Überlassungs- und Rückgabevereinbarungen bei Ausscheiden direkt von SalMax.",
      ],
      callout:
        "<strong>Gut zu wissen:</strong> Die Ausstattung des Homeoffice über den Arbeitgeber läuft völlig unabhängig von der privaten Homeoffice-Pauschale in der Steuererklärung – und tastet Ihre monatliche 50-€-Sachbezugskarte nicht an.",
      glance: [
        ["Variante 1 (Überlassung)", "100 % steuer- & SV-frei (Firmeneigentum; IT inkl. Privatnutzung nach § 3 Nr. 45 EStG)"],
        ["Variante 2 (IT-Übereignung)", "25 % Pauschalsteuer, 100 % SV-frei (§ 40 Abs. 2 Nr. 5 EStG, zusätzlich zum Lohn)"],
        ["Typische Ausstattung", "Schreibtisch, Bürostuhl, Monitor, Laptop, Tablet, Zubehör"],
        ["SalMax-Service", "Modellwahl, Überlassungs- & Rückgabevereinbarung auf Knopfdruck"],
      ],
      glanceLink: ["musterrechnung.html", "Passendes Modell besprechen →"],
    },
    kita: {
      icon: I.child,
      eyebrow: "Familie, Gesundheit & Erholung",
      pageTitle: "Kita-Zuschuss – Kinderbetreuung 100 % steuerfrei und ohne Obergrenze fördern.",
      lead: "Einer der wirkungsvollsten Benefits für Eltern im Team: Betreuungskosten für nicht schulpflichtige Kinder komplett abgabenfrei übernehmen.",
      teaser: "Einer der wirkungsvollsten Benefits für Eltern im Team: Betreuungskosten für nicht schulpflichtige Kinder komplett abgabenfrei übernehmen.",
      sections: [
        {
          h3: "Spürbare Entlastung für Familien – ohne gesetzliches Limit",
          paragraphs: [
            "Die monatlichen Gebühren für Krippe, Kindergarten, Kita oder Tagesmutter gehören für junge Familien zu den größten Fixkosten. Nach § 3 Nr. 33 EStG können Sie sich als Arbeitgeber an diesen Betreuungskosten für nicht schulpflichtige Kinder beteiligen – zu 100 % steuer- und sozialversicherungsfrei und ohne feste gesetzliche Obergrenze. Erstattungsfähig sind die tatsächlichen Kosten für Unterbringung, Betreuung und Verpflegung in der Einrichtung. Bei Ihren Mitarbeitenden kommt jeder einzelne Euro netto an, statt durch Steuern und Sozialabgaben halbiert zu werden.",
          ],
        },
        {
          h3: "Starkes Argument für Mitarbeiterbindung und Elternzeit-Rückkehrer",
          paragraphs: [
            "Für Eltern ist ein Kita-Zuschuss oft deutlich attraktiver als eine reguläre Brutto-Gehaltserhöhung – und für Ihr Unternehmen spürbar günstiger in den Lohnnebenkosten. Ob Sie einen festen Betrag pro Kind bezuschussen oder die vollen Kita-Gebühren übernehmen, legen Sie individuell fest. Gerade bei der Rückkehr aus der Elternzeit schafft dieser Baustein eine echte Win-win-Situation.",
          ],
        },
        {
          h3: "Prüfungssichere Abwicklung mit minimalem Aufwand",
          paragraphs: [
            "Voraussetzung für die Steuerfreiheit ist, dass der Zuschuss zusätzlich zum ohnehin geschuldeten Arbeitslohn gezahlt wird und die tatsächlichen Betreuungskosten per Nachweis der Einrichtung (z. B. Gebührenbescheid oder Rechnung) im Lohnkonto hinterlegt sind. SalMax erstellt die passende Zusatzvereinbarung, prüft die Nachweise und liefert Ihrer Lohnbuchhaltung die fertigen Buchungswerte – damit der Zuschuss auch bei der nächsten Prüfung absolut sicher steht.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % steuer- & SV-frei ohne Deckel:</strong> Bis zur vollen Höhe der nachgewiesenen Betreuungskosten abgabenfrei (§ 3 Nr. 33 EStG).",
        "<strong>Flexibel pro Kind gestaltbar:</strong> Gilt für Krippe, Kita, Kindergarten und anerkannte Tagesmütter bis zur Einschulung.",
        "<strong>Voll kombinierbar:</strong> Lässt sich uneingeschränkt neben der 50-€-Sachbezugskarte und Essensgutscheinen einsetzen.",
      ],
      callout:
        "<strong>Wichtig für die Praxis:</strong> Der steuerfreie Kita-Zuschuss endet mit der Einschulung des Kindes. Wir behalten den Einschulungstermin im Blick, damit die Zahlung rechtzeitig angepasst oder auf einen anderen Baustein umgestellt werden kann.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei (§ 3 Nr. 33 EStG)"],
        ["Höchstbetrag", "Keine gesetzliche Obergrenze (max. tatsächliche Kosten)"],
        ["Voraussetzung", "Nicht schulpflichtige Kinder + Nachweis der Einrichtung"],
        ["Einsatzmodell", "Zusätzlich zum ohnehin geschuldeten Arbeitslohn"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
    },
    erholung: {
      icon: I.sun,
      eyebrow: "Familie, Gesundheit & Erholung",
      pageTitle: "Erholungsbeihilfe – bis zu 364 € und mehr netto für den Jahresurlaub.",
      lead: "Ein beliebtes Urlaubs-Extra mit 25 % Pauschalsteuer und 0 % Sozialabgaben – flexibel zusätzlich zum Gehalt, statt Urlaubsgeld oder per Gehaltsumwandlung.",
      teaser: "Ein beliebtes Urlaubs-Extra mit 25 % Pauschalsteuer und 0 % Sozialabgaben – flexibel zusätzlich zum Gehalt, statt Urlaubsgeld oder per Gehaltsumwandlung.",
      sections: [
        {
          h3: "Attraktive Jahresbeträge für Singles und Familien",
          paragraphs: [
            "Mit der Erholungsbeihilfe nach § 40 Abs. 2 Satz 1 Nr. 3 EStG geben Sie Ihren Mitarbeitenden einmal im Jahr einen spürbaren Zuschuss zur Urlaubskasse. Der Arbeitgeber versteuert den Betrag pauschal mit 25 % (zzgl. Solidaritätszuschlag und ggf. Kirchensteuer) und spart sich sämtliche Sozialversicherungsbeiträge. Pro Kalenderjahr gelten folgende steuerbegünstigte Freigrenzen: 156,00 € für den Mitarbeitenden selbst, 104,00 € für den Ehe- oder eingetragenen Lebenspartner sowie 52,00 € für jedes Kind. Für eine vierköpfige Familie kommen so beispielsweise 364,00 € netto zusammen – ganz ohne Hotel- oder Reisebelege.",
          ],
        },
        {
          h3: "Kein Zusätzlichkeitsgebot – ideal auch für Umwandlung oder Urlaubsgeld",
          paragraphs: [
            "Ein großer Vorteil in der Praxis: Für die Erholungsbeihilfe gilt kein gesetzliches Zusätzlichkeitsgebot. Sie lässt sich deshalb sowohl als zusätzliches Extra, als steueroptimierter Ersatz für freiwilliges Urlaubsgeld als auch im Rahmen einer kostenneutralen Gehaltsumwandlung einsetzen – wie in unserem All-In-Musterprofil (rechnerisch 13,00 € pro Monat bei 156,00 € im Jahr). Die Auszahlung ist unkompliziert als Überweisung über die Lohnabrechnung oder als Aufladung auf die SalMax-Sachbezugskarte möglich.",
          ],
        },
        {
          h3: "Freigrenze und Urlaubszusammenhang sauber im Griff",
          paragraphs: [
            "Zwei Regeln sind entscheidend, damit die Pauschalierung bei jeder Prüfung hält: Zum einen handelt es sich um eine strenge Freigrenze (schon ein Cent zu viel macht den gesamten Betrag voll steuer- und beitragspflichtig). Zum anderen muss die Auszahlung in zeitlichem Zusammenhang mit einem zusammenhängenden Erholungsurlaub stehen – in der Praxis innerhalb von drei Monaten vor oder nach mindestens fünf Urlaubstagen. SalMax bereitet die passenden Vereinbarungen vor und übergibt die exakten Beträge sauber an Ihre Lohnbuchhaltung.",
          ],
        },
      ],
      bullets: [
        "<strong>Familienfreundlich gestaffelt:</strong> 156 € pro Mitarbeitendem, +104 € für Ehepartner, +52 € je Kind – ganz ohne Belegpflicht.",
        "<strong>Höchste Einsatzfreiheit:</strong> Zusätzlich zum Lohn, anstelle von freiwilligem Urlaubsgeld oder als Gehaltsumwandlung nutzbar.",
        "<strong>Flexibel auszahlbar:</strong> Direkt über die Gehaltsabrechnung als Geldleistung oder bequem auf die Sachbezugskarte.",
      ],
      callout:
        "<strong>Praxis-Tipp:</strong> Achten Sie auf die zeitliche Nähe zum Jahresurlaub und dokumentieren Sie kurz den Urlaubszeitraum. Mit unseren fertigen Vorlagen und Erinnerungen erfüllen Sie diese Anforderung mit einem Handgriff.",
      glance: [
        ["Höchstbeträge / Jahr", "156 € AN · +104 € Ehepartner · +52 € pro Kind (Freigrenze)"],
        ["Steuer & Abgaben", "25 % Pauschalsteuer (§ 40 Abs. 2 Nr. 3 EStG), 100 % SV-frei"],
        ["Einsatzmodell", "Zusätzlich zum Lohn, statt Urlaubsgeld oder per Umwandlung"],
        ["Auszahlungsweg", "Bar über Lohnabrechnung oder auf die Sachbezugskarte"],
        ["Voraussetzung", "Zeitlicher Zusammenhang mit Urlaub (ca. 3 Monate)"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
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
      eyebrow: "Familie, Gesundheit & Erholung",
      pageTitle: "Betriebliche Gesundheitsförderung – bis zu 600 € im Jahr steuerfrei investieren.",
      lead: "Stärken Sie Gesundheit und Leistungsfähigkeit Ihres Teams mit zertifizierten Präventionskursen – 100 % steuer- und sozialversicherungsfrei neben der 50-€-Sachbezugskarte.",
      teaser: "Stärken Sie Gesundheit und Leistungsfähigkeit Ihres Teams mit zertifizierten Präventionskursen – 100 % steuer- und sozialversicherungsfrei neben der 50-€-Sachbezugskarte.",
      sections: [
        {
          h3: "600 € Freibetrag pro Jahr – gezielt für echte Prävention",
          paragraphs: [
            "Gesunde, belastbare Mitarbeitende sind das Rückgrat jedes Betriebs. Nach § 3 Nr. 34 EStG können Sie als Arbeitgeber bis zu 600,00 € pro Mitarbeiter und Kalenderjahr komplett steuer- und sozialversicherungsfrei in anerkannte Maßnahmen zur Gesundheitsförderung und Prävention investieren. Dazu zählen zertifizierte Kurse in den Bereichen Bewegung und Rückengesundheit, Stressbewältigung, Entspannung, gesunde Ernährung oder Suchtprävention – sowohl vor Ort im Betrieb als auch bei externen Kursanbietern oder als zertifizierter Online-Kurs.",
          ],
        },
        {
          h3: "Klare Abgrenzung schützt Ihren 50-€-Sachbezug",
          paragraphs: [
            "Wichtig für eine reibungslose Lohnsteuerprüfung: Die 600-€-Steuerbefreiung gilt ausschließlich für Maßnahmen, die den Qualitätskriterien der gesetzlichen Krankenkassen (§§ 20, 20b SGB V) entsprechen und entsprechend zertifiziert sind. Eine klassische Fitnessstudio-Mitgliedschaft oder eine normale Wellness-Massage fällt nicht darunter – diese lassen sich jedoch häufig problemlos über die monatliche 50-€-Sachbezugskarte abbilden. SalMax prüft vorab gemeinsam mit Ihnen, welche Angebote den Zertifizierungs-Anforderungen genügen, damit beide Fördertöpfe sauber getrennt bleiben.",
          ],
        },
        {
          h3: "Echter Freibetrag zusätzlich zum Arbeitslohn",
          paragraphs: [
            "Anders als bei der 50-€-Freigrenze handelt es sich bei den 600,00 € um einen echten Freibetrag: Wird der Betrag überschritten, bleibt der Anteil bis 600,00 € dennoch steuerfrei. Voraussetzung ist, dass die Förderung zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt wird. Wir dokumentieren Teilnahmebescheinigungen und Zertifikate sauber für Ihre Lohnbuchhaltung.",
          ],
        },
      ],
      bullets: [
        "<strong>Bis zu 600,00 € pro Jahr steuer- & SV-frei:</strong> Echter Freibetrag nach § 3 Nr. 34 EStG für zertifizierte Prävention.",
        "<strong>Vielfältige Themen:</strong> Rücken- und Bewegungskurse, Stressabbau, Ergonomie, Ernährungsberatung – auch digital nutzbar.",
        "<strong>Saubere Trennung durch SalMax:</strong> Wir prüfen Zertifizierungen vorab, damit Ihre 50-€-Sachbezugskarte unberührt bleibt.",
      ],
      callout:
        "<strong>Praxis-Hinweis:</strong> Suchen Ihre Mitarbeitenden eher einen Zuschuss fürs reguläre Fitnessstudio? Dann kombinieren Sie die zertifizierte Gesundheitsförderung einfach mit unserer 50-€-Sachbezugskarte – so decken Sie beide Wünsche rechtssicher ab.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei (§ 3 Nr. 34 EStG)"],
        ["Höchstbetrag", "Bis zu 600,00 € pro Mitarbeiter und Kalenderjahr (Freibetrag)"],
        ["Voraussetzung", "Zertifizierte Präventionsmaßnahme (§§ 20, 20b SGB V)"],
        ["Einsatzmodell", "Zusätzlich zum ohnehin geschuldeten Arbeitslohn"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team berechnen lassen →"],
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
      eyebrow: "Anerkennung & Kaufkraft",
      pageTitle: "50-€-Sachbezugskarte – 600 € netto im Jahr, maximal automatisiert.",
      lead: "Unsere ZAG-konforme Prepaid-Mastercard über das E-Geld-Institut PayCenter: im individuellen Kartendesign, ohne Onboardingkosten, bis 25.000 € ansparbar, mit Apple Pay – und vollautomatisiert über die Lohnabrechnung aufladbar.",
      teaser: "Unsere ZAG-konforme Prepaid-Mastercard über das E-Geld-Institut PayCenter: im individuellen Kartendesign, ohne Onboardingkosten, bis 25.000 € ansparbar, mit Apple Pay – und vollautomatisiert über die Lohnabrechnung aufladbar.",
      sections: [
        {
          h3: "Jeden Monat 50 € komplett steuer- und sozialversicherungsfrei",
          paragraphs: [
            "Mit der SalMax-Sachbezugskarte nach § 8 Abs. 2 Satz 11 EStG schenken Sie Ihren Mitarbeitenden jeden Monat bis zu 50,00 € echte Kaufkraft – 100 % steuer- und sozialversicherungsfrei, gewährt zusätzlich zum ohnehin geschuldeten Arbeitslohn (§ 8 Abs. 4 EStG). Die Karte basiert auf Mastercard® und wird über das regulierte deutsche E-Geld-Institut PayCenter bereitgestellt. Sie erfüllt sämtliche gesetzlichen Vorgaben des Zahlungsdiensteaufsichtsgesetzes (ZAG): keine Barauszahlung, kein Kreditrahmen (nicht überziehbar) und ein regionaler Einsatzbereich rund um das zweistellige Postleitzahlgebiet sowie die direkt angrenzenden PLZ-Bereiche – ideal zum Einkaufen, Tanken und für Freizeitaktivitäten.",
          ],
        },
        {
          h3: "Maximaler Komfort für Mitarbeitende: Ansparen, Apple Pay oder ganz ohne App",
          paragraphs: [
            "Ihre Mitarbeitenden müssen das Guthaben nicht bis zum Monatsende ausgeben: Auf dem Konto bei PayCenter lassen sich Beträge langfristig bis zu 25.000 € ansparen – perfekt auch für größere Wünsche. Über die optionale VIMpay App behalten Mitarbeitende Guthaben, Aufladungen und Umsätze in Echtzeit im Blick, können PIN und CVC jederzeit nachsehen und die Karte direkt für Apple Pay oder Google Pay hinterlegen. Wer keine App nutzen möchte, prüft seinen Kontostand einfach im gesicherten Web-Portal. Die Zustellung erfolgt wahlweise direkt an die Privatanschrift oder als Sammellieferung in Ihren Betrieb – der PIN-Brief geht aus Sicherheitsgründen immer separat direkt nach Hause.",
          ],
        },
        {
          h3: "Minimaler Aufwand für Ihren Betrieb: IBAN-Aufladung, Dauerauftrag, Portal & API",
          paragraphs: [
            "In der Verwaltung passt sich die SalMax-Sachbezugskarte exakt an Ihre bestehenden Prozesse an. Jede Karte verfügt über eine eigene Auflade-IBAN und kann dadurch direkt automatisiert über Ihre laufende Lohnabrechnung aufgeladen werden. Alternativ laden Sie die Karten per Dauerauftrag vom Firmenkonto oder bequem über einen Listen-Upload im Firmenportal auf. Auch für die Anlage neuer Karten bieten wir Ihnen maximale Flexibilität – vom Einzelantrag über Listen-Importe bis hin zur direkten API-Anbindung für größere Unternehmen. Auf Wunsch erhalten Sie die Karten zudem im individuellen Kartendesign Ihres Unternehmens – ganz ohne Onboardingkosten oder versteckte Einmalkosten, inklusive kompletter Dokumentation und unserer kontinuierlichen Hotline für alle Fragen.",
          ],
        },
        {
          h3: "Eine Karte für weitere Extras – sauber getrennt vom Essenszuschuss",
          paragraphs: [
            "Auf derselben Sachbezugskarte können Sie zusätzlich zur monatlichen 50-€-Freigrenze auch steuerfreie Geschenke zu persönlichen Anlässen (bis 60 €) sowie pauschal versteuerte Prämien nach § 37b EStG aufladen. Die Essensgutscheine (über MealScan oder Papierchecks) und die Internetpauschale bleiben davon sauber getrennt, damit die strenge 50-€-Freigrenze zu keinem Zeitpunkt gefährdet wird.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % ZAG-konforme Mastercard® (PayCenter):</strong> Regional breit einsetzbar für Supermarkt, Tanken & Freizeit – mit Ansparfunktion bis 25.000 €.",
        "<strong>Modern & alltagstauglich:</strong> Kontaktlos per Apple Pay und Google Pay über die VIMpay App oder ganz ohne App im Web-Portal nutzbar.",
        "<strong>Vollautomatisierte Aufladung & Anlage:</strong> Per eigener IBAN direkt aus der Lohnabrechnung, per Dauerauftrag, Portal-Upload oder API.",
        "<strong>Individuelles Kartendesign & 0 € Onboarding:</strong> Auf Wunsch in Ihrem Firmenlook – ab 4,00 € je aktivem Mitarbeiter und Monat, ohne einmalige Setup-Gebühren und ab 50 Mitarbeitenden zu individuellen Staffelpreisen.",
      ],
      callout:
        "<strong>Wichtig zur 50-€-Grenze:</strong> Da es sich um eine Freigrenze handelt (50,01 € würden den gesamten Betrag steuer- und beitragspflichtig machen), achten wir bei der Einrichtung strikt darauf, dass sich keine weiteren Sachbezüge versehentlich mit den 50 € überschneiden.",
      glance: [
        ["Steuer & Abgaben", "Bis 50,00 € / Monat 100 % steuer- & SV-frei (§ 8 Abs. 2 S. 11 EStG)"],
        ["Kartenbasis", "Prepaid-Mastercard® (PayCenter, ZAG-konform, 2-stelliges PLZ-Netz)"],
        ["Mitarbeiter-Extras", "Ansparen bis 25.000 € · VIMpay App (Apple/Google Pay) oder Web-Portal"],
        ["Aufladung & Anlage", "Eigene IBAN (direkt via Lohn), Dauerauftrag, Portal-Upload & API"],
        ["Einsatzmodell", "Zusätzlich zum ohnehin geschuldeten Arbeitslohn (§ 8 Abs. 4 EStG)"],
        ["Kartendesign & Start", "Individuelles Kartendesign möglich · 0 € Onboarding- & Einmalkosten"],
      ],
      glanceLink: ["preise.html", "Zu den Preisen & Konditionen →"],
    },
    anlass: {
      icon: I.gift,
      eyebrow: "Anerkennung & Wertschätzung",
      pageTitle: "Geschenke zum persönlichen Anlass – bis 60 € steuerfrei, direkt auf die Karte.",
      lead: "Würdigen Sie Geburtstage, Hochzeiten oder runde Dienstjubiläen mit bis zu 60 € brutto komplett abgabenfrei – zusätzlich zum monatlichen 50-€-Sachbezug.",
      teaser: "Würdigen Sie Geburtstage, Hochzeiten oder runde Dienstjubiläen mit bis zu 60 € brutto komplett abgabenfrei – zusätzlich zum monatlichen 50-€-Sachbezug.",
      sections: [
        {
          h3: "Persönliche Meilensteine wertschätzen – 100 % steuer- und SV-frei",
          paragraphs: [
            "Kleine Aufmerksamkeiten zu den wichtigen Momenten im Leben stärken die Verbundenheit im Team nachhaltig. Nach R 19.6 Abs. 1 LStR bleiben Sachzuwendungen bis zu 60,00 € (brutto inkl. MwSt.) pro besonderem persönlichen Ereignis vollständig steuer- und sozialversicherungsfrei. Zu den anerkannten persönlichen Anlässen zählen unter anderem jeder Geburtstag, die Hochzeit, die Geburt oder Adoption eines Kindes, eine bestandene Prüfung (z. B. Abschluss oder Meisterprüfung) sowie runde persönliche Dienstjubiläen (z. B. 10 oder 20 Jahre Betriebszugehörigkeit).",
          ],
        },
        {
          h3: "Besonders bequem: Direkt auf die bestehende Sachbezugskarte laden",
          paragraphs: [
            "Sie müssen für Geburtstage oder Jubiläen keine Geschenkgutscheine mehr im Einzelhandel besorgen oder verwalten: Bei SalMax laden Sie die 60,00 € einfach als separaten, klar gekennzeichneten Ladeposten direkt auf die bestehende SalMax-Sachbezugskarte des Mitarbeitenden. Der große Vorteil: Diese Aufladung zählt steuerlich nicht auf die monatliche 50-€-Sachbezugsgrenze mit – im Geburtstagsmonat kommen so bis zu 110,00 € komplett abgabenfrei auf der Karte an.",
          ],
        },
        {
          h3: "Persönlicher Anlass vs. allgemeine Feiertage",
          paragraphs: [
            "Entscheidend für die Steuerfreiheit ist, dass es sich um ein echtes persönliches Ereignis des einzelnen Mitarbeitenden handelt – und dass keine Barauszahlung erfolgt. Allgemeine Anlässe für die gesamte Belegschaft (wie Weihnachten, Ostern oder Betriebsfeiern) fallen nicht unter diese 60-€-Regel, lassen sich aber problemlos über andere steuerliche Bausteine (wie § 37b EStG oder den Freibetrag für Betriebsveranstaltungen) abbilden. SalMax unterstützt Sie bei der sauberen Dokumentation fürs Lohnkonto.",
          ],
        },
      ],
      bullets: [
        "<strong>Bis zu 60,00 € je persönlichem Anlass:</strong> 100 % steuer- und sozialversicherungsfrei – auch mehrfach im Jahr bei verschiedenen Ereignissen.",
        "<strong>Direkt auf die Sachbezugskarte ladbar:</strong> Kein Gutschein-Einkauf nötig, sofort für den Mitarbeitenden verfügbar.",
        "<strong>Zusätzlich zu den monatlichen 50 €:</strong> Die reguläre 50-€-Freigrenze bleibt im selben Monat vollständig unberührt.",
      ],
      callout:
        "<strong>Praxis-Hinweis:</strong> Da die 60,00 € eine Freigrenze inklusive Mehrwertsteuer sind, darf der Betrag nicht überschritten werden. Über eine punktgenaue 60,00-€-Aufladung auf die Sachbezugskarte schließen Sie Rundungs- oder Portofehler automatisch aus.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei bis 60,00 € brutto (R 19.6 Abs. 1 LStR)"],
        ["Typische Anlässe", "Geburtstag, Hochzeit, Geburt eines Kindes, Prüfung, rundes Dienstjubiläum"],
        ["Bereitstellung", "Bequem direkt auf die SalMax-Sachbezugskarte ladbar"],
        ["50-€-Sachbezug", "Bleibt im selben Monat voll separat nutzbar (bis 110 € gesamt)"],
        ["Wichtige Regel", "Sachzuwendung (keine Barauszahlung), Anlass dokumentieren"],
      ],
      glanceLink: ["musterrechnung.html", "Für unser Team einrichten lassen →"],
    },
    bonus: {
      icon: I.bonus,
      eyebrow: "Anerkennung & Prämien",
      pageTitle: "Bonus & Sonderzahlung nach § 37b EStG – mehr Netto statt hoher Brutto-Abzüge.",
      lead: "Bis zu 10.000 € im Jahr als pauschal versteuerte Sachzuwendung auf die Karte – flexibel einmalig oder monatlich verteilt und oft schon bei geringeren Einkommen günstiger als eine Brutto-Erhöhung.",
      teaser: "Bis zu 10.000 € im Jahr als pauschal versteuerte Sachzuwendung auf die Karte – flexibel einmalig oder monatlich verteilt und oft schon bei geringeren Einkommen günstiger als eine Brutto-Erhöhung.",
      sections: [
        {
          h3: "Einmalprämie oder monatliche Zahlung direkt auf die Sachbezugskarte",
          paragraphs: [
            "Ob Leistungsprämie, Projektbonus, Weihnachtsgeld-Alternative oder laufende Anerkennung: Mit § 37b Abs. 2 EStG können Sie Ihren Mitarbeitenden zusätzlich zum ohnehin geschuldeten Arbeitslohn Sachzuwendungen bis zu einer Obergrenze von 10.000,00 € pro Person und Kalenderjahr gewähren – pauschal versteuert mit 30 % Einkommensteuer durch den Arbeitgeber (zzgl. Solidaritätszuschlag und ggf. pauschaler Kirchensteuer). Besonders praktisch: Der Bonus muss nicht als Einmalzahlung am Jahresende fließen, sondern lässt sich auch flexibel monatlich verteilt direkt auf die SalMax-Sachbezugskarte aufladen und dort bis zu 25.000 € ansparen.",
          ],
        },
        {
          h3: "Warum sich § 37b EStG oft schon bei geringeren Einkommen lohnt",
          paragraphs: [
            "Viele Unternehmen denken, eine 30-%-Pauschalsteuer rechne sich nur für Spitzenverdiener. Das ist ein verbreiteter Rechenfehler – denn der entscheidende Vorteil liegt in der Bemessungsgrundlage. Bei einer regulären Brutto-Gehaltserhöhung oder Barprämie müssen Sie einen deutlich höheren Bruttobetrag auszahlen, damit nach persönlicher Lohnsteuer und Sozialabgaben der gewünschte Nettobetrag beim Mitarbeitenden ankommt – die Steuer wird also auf das hohe Brutto berechnet. Bei § 37b EStG ist Bemessungsgrundlage für die Steuer hingegen immer nur der deutlich niedrigere Sachbezugswert (das eigentliche Guthaben auf der Karte), und die vom Betrieb übernommene Pauschalsteuer erhöht das Brutto nicht. Dadurch rechnet sich dieser Weg häufig bereits bei kleineren und mittleren Einkommen – auch als clevere Alternative zu einer klassischen Gehaltserhöhung.",
          ],
        },
        {
          h3: "Centgenau geprüft statt pauschal geraten",
          paragraphs: [
            "Weil bei § 37b Abs. 2 EStG gesetzliche Spielregeln wie das Zusätzlichkeitsgebot und die einheitliche Ausübung für alle begünstigten Mitarbeitenden innerhalb eines Wirtschaftsjahres gelten, prüfen wir vorab jeden Einzelfall. SalMax berechnet mit eigenen Gehaltsrechnern auf den Cent genau, ab welcher Höhe und für welche Mitarbeitenden sich die Sachzuwendung gegenüber einer klassischen Brutto-Zahlung lohnt, und liefert Ihrer Lohnbuchhaltung die fertige Dokumentation.",
          ],
        },
      ],
      bullets: [
        "<strong>Bis zu 10.000,00 € pro Jahr:</strong> Einmalig als Bonus/Sonderzahlung oder flexibel monatlich verteilt auf die Sachbezugskarte ladbar.",
        "<strong>Günstigere Bemessungsgrundlage:</strong> Besteuerung auf Basis des niedrigeren Sachbezugswerts statt eines hochgerechneten Bruttos – oft schon bei geringeren Einkommen lukrativ.",
        "<strong>Prüfung & Rechner von SalMax:</strong> Centgenauer Vergleich gegen klassische Brutto-Erhöhungen plus rechtssichere Umsetzung mit Ihrer Kanzlei.",
      ],
      callout:
        "<strong>Gut zu wissen:</strong> Da es sich um eine echte Sachzuwendung handelt, darf der Bonus nach § 37b EStG nicht in bar ausgezahlt werden. Über die Aufladung auf unsere ZAG-konforme SalMax-Sachbezugskarte setzen Sie diesen Baustein sauber und ohne Verwaltungsaufwand um.",
      glance: [
        ["Rechtsgrundlage", "§ 37b Abs. 2 EStG (30 % Pauschalsteuer zzgl. SolZ/KiSt)"],
        ["Höchstbetrag", "Bis zu 10.000,00 € pro Mitarbeiter und Kalenderjahr"],
        ["Auszahlungsrhythmus", "Einmalig als Sonderzahlung oder monatlich verteilt"],
        ["Ausgabeweg", "Direkte Aufladung auf die SalMax-Sachbezugskarte"],
        ["Besonderer Hebel", "Steuer nur auf den Sachbezugswert – oft auch bei geringeren Einkommen günstiger als Brutto"],
      ],
      glanceLink: ["musterrechnung.html", "Vorteil für unser Team berechnen →"],
    },
    fortbildung: {
      icon: I.book,
      eyebrow: "Anerkennung & Entwicklung",
      pageTitle: "Fort- und Weiterbildung – Fachwissen 100 % steuerfrei fördern.",
      lead: "Investieren Sie abgabenfrei in Seminare, Zertifikate, Sprachkurse oder berufliche Abschlüsse – ohne festen Höchstbetrag und ohne Belastung Ihres Sachbezugsbudgets.",
      teaser: "Investieren Sie abgabenfrei in Seminare, Zertifikate, Sprachkurse oder berufliche Abschlüsse – ohne festen Höchstbetrag und ohne Belastung Ihres Sachbezugsbudgets.",
      sections: [
        {
          h3: "Steuerfrei qualifizieren – für den aktuellen Job und die Zukunft",
          paragraphs: [
            "Wer in die Entwicklung seiner Mitarbeitenden investiert, sichert Fachkräfte und stärkt das eigene Unternehmen. Nach § 3 Nr. 19 EStG sowie den Regelungen zum überwiegend eigenbetrieblichen Interesse bleiben Kosten für betrieblich veranlasste Fort- und Weiterbildungen vollständig steuer- und sozialversicherungsfrei – ohne gesetzliche Betragsgrenze. Gefördert werden können nicht nur rein fachspezifische Seminare, Fachliteratur, Meister- oder Fachwirtausbildungen, sondern nach § 3 Nr. 19 EStG auch Maßnahmen, die die allgemeine Beschäftigungsfähigkeit stärken – etwa Sprachkurse oder moderne IT- und KI-Schulungen.",
          ],
        },
        {
          h3: "Rechnungsstellung und saubere Abgrenzung im Blick",
          paragraphs: [
            "Damit die Finanzverwaltung die Weiterbildung problemlos anerkennt, sollte der Bezug zur beruflichen Entwicklung kurz dokumentiert sein und die Rechnung idealerweise direkt auf das Unternehmen ausgestellt werden (oder bei Erstattung gegen Nachweis sauber im Lohnkonto abgelegt sein). Wichtig: Kosten, die der Arbeitgeber steuerfrei übernimmt oder erstattet, dürfen vom Mitarbeitenden nicht noch einmal als Werbungskosten in der privaten Steuererklärung angesetzt werden.",
          ],
        },
        {
          h3: "Klar getrennt von der 50-€-Sachbezugskarte",
          paragraphs: [
            "Echte Fort- und Weiterbildungen laufen über ihren eigenen steuerfreien Rahmen und belasten weder die 50-€-Sachbezugskarte noch andere Benefits. SalMax unterstützt Sie bei der klaren Einordnung, liefert passende Weiterbildungs- und ggf. Rückzahlungsvereinbarungen und stimmt die Buchung mit Ihrer Lohnbuchhaltung ab.",
          ],
        },
      ],
      bullets: [
        "<strong>100 % steuer- & SV-frei ohne Limit:</strong> Von Seminaren und Prüfungsgebühren bis zu Sprach- und IT-Kursen (§ 3 Nr. 19 EStG).",
        "<strong>Starkes Bindungsinstrument:</strong> Entwickelt Fachkräfte gezielt im eigenen Betrieb weiter, statt sie teuer neu zu suchen.",
        "<strong>Saubere Unterlagen:</strong> Klare Abgrenzung zu privaten Kursen und fertige Dokumentation fürs Lohnkonto.",
      ],
      callout:
        "<strong>Praxis-Tipp:</strong> Bei größeren, kostenintensiven Weiterbildungen (z. B. Meister, Techniker oder berufsbegleitendes Studium) sollte vorab eine transparente Weiterbildungsvereinbarung getroffen werden – wir unterstützen Sie gern bei der strukturierten Vorbereitung.",
      glance: [
        ["Steuer & Abgaben", "100 % steuer- & SV-frei (§ 3 Nr. 19 EStG / R 19.7 LStR)"],
        ["Höchstbetrag", "Keine feste gesetzliche Obergrenze"],
        ["Umfang", "Fachkurse, Prüfungen, Sprach- & IT-Kurse, Fachliteratur"],
        ["50-€-Sachbezug", "Bleibt komplett separat & zusätzlich nutzbar"],
        ["Wichtige Regel", "Rechnung auf den Betrieb oder Erstattung gegen Beleg (keine Doppelabsetzung)"],
      ],
      glanceLink: ["musterrechnung.html", "Mehr erfahren & besprechen →"],
    },
    bav: {
      icon: I.shield,
      eyebrow: "Vorsorge & Zukunft",
      pageTitle: "Betriebliche Altersvorsorge – Vermögensaufbau sogar ohne Netto-Verzicht.",
      lead: "Kombinieren Sie die geförderte bAV intelligent mit Essensgutscheinen zur ‚Null-Euro-Rente‘: gleiche Kaufkraft heute, spürbar mehr Vorsorge für morgen.",
      teaser: "Kombinieren Sie die geförderte bAV intelligent mit Essensgutscheinen zur ‚Null-Euro-Rente‘: gleiche Kaufkraft heute, spürbar mehr Vorsorge für morgen.",
      sections: [
        {
          h3: "Die ‚Null-Euro-Rente‘: 120 € im Monat in die bAV bei 0 € Netto-Verzicht",
          paragraphs: [
            "Viele Mitarbeitende zögern bei der betrieblichen Altersvorsorge (bAV), weil sie heute nicht auf monatliches Nettogehalt verzichten möchten. Genau diese Hürde löst SalMax durch die clevere Kombination aus Entgeltumwandlung und Essenszuschuss: In unserem geprüften Musterprofil (3.500,00 € brutto, Steuerklasse 1, kirchensteuerpflichtig) bleiben das Netto auf dem Konto (2.129,22 €) und der Essenszuschuss (92,04 €) zusammen bei exakt 2.221,26 € – also absolutem Gleichstand zur heutigen Kaufkraft. Gleichzeitig fließen jeden Monat 120,00 € (+1.440,00 € im Jahr) zusätzlich in die betriebliche Altersvorsorge, während sich der gesetzliche Rentenanspruch lediglich um rund 1,80 € pro Jahr verändert.",
          ],
        },
        {
          h3: "Hohe staatliche Förderung nach § 3 Nr. 63 EStG",
          paragraphs: [
            "Auch unabhängig vom Essenszuschuss bleibt die bAV ein starker Vorsorgebaustein: Beiträge aus der Entgeltumwandlung sind bis zu 8 % der Beitragsbemessungsgrenze der Rentenversicherung steuerfrei und bis zu 4 % sozialversicherungsfrei. Zudem profitieren Mitarbeitende vom gesetzlichen Arbeitgeberzuschuss (in der Regel 15 % bei eingesparten Sozialversicherungsbeiträgen), den Unternehmen auf Wunsch freiwillig aufstocken können.",
          ],
        },
        {
          h3: "Centgenaue Berechnung – Ihr Vorsorgepartner bleibt an Bord",
          paragraphs: [
            "SalMax ist kein Versicherungsunternehmen und drängt Ihnen keinen bestimmten Tarif auf. Der eigentliche Vorsorgevertrag läuft wie gewohnt über Ihren bestehenden Versicherungsmakler oder Vorsorgepartner. Unsere Aufgabe ist das rechnerische und administrative Fundament: Wir berechnen die ‚Null-Euro-Rente‘ für jede Steuerklasse und jedes Gehalt auf den Cent genau, erstellen die fertigen Entgeltumwandlungs- und Zusatzvereinbarungen auf Knopfdruck und übergeben alle Werte sauber an Ihre Lohnbuchhaltung.",
          ],
        },
      ],
      bullets: [
        "<strong>Null-Euro-Rente als Türöffner:</strong> Im Musterprofil +120,00 € monatlich in die Altersvorsorge bei 0,00 € Kaufkraftverlust heute.",
        "<strong>Doppelt gefördert:</strong> Steuer- und SV-Ersparnis nach § 3 Nr. 63 EStG plus Arbeitgeberzuschuss.",
        "<strong>Unabhängig & vollständig vorbereitet:</strong> Centgenaue Gehaltsrechner und fertige Vereinbarungen – frei kombinierbar mit Ihrem Vorsorgepartner.",
      ],
      callout:
        "<strong>Transparenz-Hinweis:</strong> Die konkreten Spar- und Vorsorgebeträge hängen immer von Gehalt, Steuerklasse und Familienstand ab. Wir rechnen das Modell für jeden interessierten Mitarbeitenden individuell durch – inklusive klarer Übersicht zu Unverfallbarkeit und Mitnahme bei Arbeitgeberwechsel.",
      glance: [
        ["Muster-Effekt (Null-Euro-Rente)", "+120,00 € / Monat (+1.440 € / Jahr) bAV bei gleicher Kaufkraft heute"],
        ["Steuer & Abgaben", "Steuerfrei bis 8 % BBG, SV-frei bis 4 % BBG (§ 3 Nr. 63 EStG)"],
        ["Einsatzmodell", "Entgeltumwandlung (ideal in Kombi mit Essenszuschuss) oder AG-finanziert"],
        ["Rolle von SalMax", "Centgenaue Berechnung, Vereinbarungen & Lohn-Übergabe (kein Versicherer)"],
      ],
      glanceLink: ["musterrechnung.html", "Null-Euro-Rente für unser Team berechnen →"],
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
