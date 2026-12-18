import type { Dictionary } from "./tr";

export const de: Dictionary = {
  meta: {
    prices: { title: "Transfer-Preisliste", description: "Feste Transferpreise zwischen dem Flughafen Izmir und allen Zielen." },
    account: { title: "Mein Konto", description: "Melden Sie sich an oder erstellen Sie ein Konto, um Buchungen zu sehen und Bewertungen zu schreiben." },
    home: {
      title: "Izmir VIP Transfer | Flughafen-, Hotel- und Städtetransfers",
      description:
        "Private VIP-Transfers von und zum Flughafen Izmir Adnan Menderes. Feste, klare Preise und einfache Online-Buchung.",
    },
    transfer: {
      title: "Transferpreis berechnen",
      description:
        "Wählen Sie Ihr Ziel, Datum und die Personenzahl und sehen Sie sofort den Preis für den Flughafentransfer.",
    },
    vehicles: {
      title: "Unsere Transferfahrzeuge",
      description:
        "Komfortable VIP-Transferfahrzeuge für Ihre Gruppe und Ihr Gepäck: Megane, Vito und Sprinter.",
    },
    about: {
      title: "Über uns",
      description:
        "Sichere, pünktliche und komfortable private Transfers in und um Izmir.",
    },
    faq: {
      title: "Häufige Fragen",
      description:
        "Antworten zu unserem VIP-Transfer in Izmir, zu Preisen und zur Buchung.",
    },
    contact: {
      title: "Kontakt",
      description:
        "Erreichen Sie uns per Telefon, E-Mail oder WhatsApp für Buchungen und Fragen.",
    },
    booking: {
      title: "Buchung",
      description: "Schließen Sie Ihre Transferbuchung ab.",
    },
  },
  common: {
    close: "Schließen",
    loading: "Wird geladen…",
    skip: "Zum Inhalt springen",
    retry: "Erneut versuchen",
  },
  nav: {
    prices: "Preise",
    account: "Mein Konto",
    login: "Anmelden / Registrieren",
    home: "Startseite",
    transfer: "Transfer",
    vehicles: "Fahrzeuge",
    about: "Über uns",
    faq: "FAQ",
    contact: "Kontakt",
    book: "Jetzt buchen",
    menu: "Menü",
    language: "Sprache",
  },
  hero: {
    badge: "Premium VIP Transfer",
    title1: "Komfortable Fahrt,",
    title2: "Sicherer Transfer",
    subtitle:
      "Private VIP-Transfers ab Flughafen, Hotels und zwischen Städten in und um Izmir.",
    trust: [
      "Klare, transparente Preise",
      "Professionelle Fahrer",
      "Einfache Online-Buchung",
    ],
  },
  panel: {
    from: "Von",
    destinationPlaceholder: "Ziel wählen oder suchen",
    to: "Nach",
    date: "Datum",
    time: "Uhrzeit",
    passengers: "Personen",
    calculate: "Preis berechnen",
    swap: "Richtung tauschen",
    noResults: "Keine Ergebnisse",
    decrease: "Weniger",
    increase: "Mehr",
  },
  errors: {
    destinationRequired: "Bitte wählen Sie Ihr Zielgebiet.",
    dateRequired: "Bitte wählen Sie Datum und Uhrzeit.",
    past_date: "Datum und Uhrzeit dürfen nicht in der Vergangenheit liegen.",
    too_many_passengers:
      "Online-Preise sind für bis zu {max} Personen verfügbar. Für größere Gruppen kontaktieren Sie uns bitte.",
    price_unavailable:
      "Für dieses Fahrzeug gibt es auf dieser Strecke keinen Online-Preis. Bitte kontaktieren Sie uns.",
    route_unavailable:
      "Diese Strecke ist derzeit nicht verfügbar. Bitte wählen Sie ein anderes Gebiet.",
    rate_limited:
      "Zu viele Versuche. Bitte warten Sie kurz und versuchen Sie es erneut.",
    generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    quote_expired:
      "Das Preisangebot ist abgelaufen. Bitte berechnen Sie den Preis erneut.",
    nameInvalid: "Bitte geben Sie Ihren vollständigen Namen ein.",
    phoneInvalid: "Bitte geben Sie eine gültige Telefonnummer ein.",
    emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    addressInvalid: "Bitte geben Sie die Adresse ein.",
    capacity_exceeded:
      "Das gewählte Fahrzeug ist für diese Personenzahl zu klein.",
    luggage_exceeded:
      "Die Gepäckkapazität des gewählten Fahrzeugs wird überschritten.",
    vehicle_unavailable: "Das gewählte Fahrzeug ist derzeit nicht verfügbar.",
    invalid_request:
      "Einige Angaben sind ungültig. Bitte prüfen Sie Ihre Eingaben.",
    no_vehicles: "Derzeit sind keine Fahrzeuge verfügbar.",
  },
  wizard: {
    steps: ["Route", "Datum & Gäste", "Fahrzeug", "Preis", "Angaben"],
    step1Title: "Von wo nach wo?",
    step1Hint:
      "Wählen Sie das Gebiet, in das oder aus dem Sie reisen. Der Preis gilt für beide Richtungen.",
    step2Title: "Wann und wie viele Personen?",
    step3Title: "Wählen Sie Ihr Fahrzeug",
    step4Title: "Transferübersicht",
    continue: "Weiter",
    back: "Zurück",
    calculating: "Preis wird vorbereitet…",
    calculatingHint: "Streckenpreis wird abgerufen",
    selectVehicle: "Dieses Fahrzeug wählen",
    selected: "Ausgewählt",
    unavailable: "Für diese Personenzahl nicht geeignet",
    route: "Route",
    priceOnRequest:
      "Schreiben Sie uns, um den Preis für dieses Fahrzeug auf dieser Strecke zu erhalten.",
    askPrice: "Preis anfragen",
    vehicle: "Gewähltes Fahrzeug",
    price: "Gesamtpreis",
    proceed: "Weiter zur Buchung",
    priceNote: "Dies ist der Festpreis für diese Strecke.",
    notListed:
      "Ihr Gebiet fehlt in der Liste? Fragen Sie den Preis per WhatsApp an.",
    askPriceMessage:
      "Hallo, ich möchte einen Preis für einen {vehicle}-Transfer auf der Strecke {route} erhalten.",
    askPriceMessageNoVehicle:
      "Hallo, ich möchte einen Transferpreis für ein Gebiet anfragen, das nicht in der Liste steht.",
    whatsappGreeting: "Hallo",
  },
  vehicle: {
    passengers: "Personen",
    luggage: "Koffer",
    passengersCount: { one: "Person", other: "Personen" },
    luggageCount: { one: "Koffer", other: "Koffer" },
    features: ["Klimatisiert", "Professioneller Fahrer", "Klarer Preis"],
  },
  booking: {
    title: "Buchung abschließen",
    subtitle:
      "Geben Sie Ihre Daten ein; Ihre Anfrage erreicht uns über WhatsApp.",
    summaryTitle: "Transferübersicht",
    name: "Vor- und Nachname",
    phone: "Telefon",
    email: "E-Mail",
    pickup: "Abholadresse",
    dropoff: "Zieladresse",
    pickupHint: "Hotelname, Straße, Hausnummer usw.",
    date: "Datum",
    time: "Uhrzeit",
    passengers: "Personen",
    luggage: "Koffer",
    flight: "Flugnummer",
    optional: "(optional)",
    note: "Hinweis",
    notePlaceholder: "Kindersitz, Wartezeit oder andere Wünsche.",
    complete: "Buchung abschließen",
    sending: "Wird gesendet…",
    missingTitle: "Berechnen Sie zuerst den Preis",
    missingText: "Für eine Buchung wählen Sie bitte zuerst Route und Fahrzeug.",
    startOver: "Transfer berechnen",
    successTitle: "Anfrage erhalten",
    successText:
      "Senden Sie die vorbereitete WhatsApp-Nachricht, um Ihre Buchungsanfrage abzuschließen. Unser Team meldet sich bei Ihnen.",
    reference: "Buchungsnr.",
    sendWhatsapp: "Per WhatsApp senden",
    redirecting: "Weiterleitung zu WhatsApp in {n} Sekunden…",
    stay: "Auf dieser Seite bleiben",
    openWhatsappWeb: "In WhatsApp Web öffnen",
    copyMessage: "Nachricht kopieren",
    copied: "Kopiert ✓",
    whatsappHelp:
      "Hängt die WhatsApp-Desktop-App bei „Chat wird gestartet“, öffnen Sie WhatsApp Web oder kopieren Sie die Nachricht und senden Sie sie selbst an {phone}.",
    newTransfer: "Neuer Transfer",
    privacy: "Ihre Daten werden nur zur Bearbeitung Ihrer Buchung verwendet.",
    changeRoute: "Route ändern",
  },
  home: {
    routesTitle: "Beliebte Strecken",
    routesSubtitle:
      "Unsere gefragtesten Transferrouten. Wählen Sie eine und sehen Sie sofort den Preis.",
    routesCta: "Preis ansehen",
    vehiclesTitle: "Unsere Fahrzeuge",
    vehiclesSubtitle:
      "Komfortable, gepflegte Fahrzeuge für Ihre Gruppe und Ihr Gepäck.",
    vehiclesAll: "Alle Fahrzeuge ansehen",
    howTitle: "So funktioniert es",
    howSubtitle: "Ihre Buchung ist in vier einfachen Schritten fertig.",
    steps: [
      {
        title: "Strecke wählen",
        text: "Wählen Sie das Gebiet, in das oder vom Flughafen aus Sie reisen.",
      },
      {
        title: "Fahrzeug wählen",
        text: "Wählen Sie das passende Fahrzeug für Ihre Gruppe.",
      },
      {
        title: "Preis ansehen",
        text: "Sehen Sie einen festen, klaren Preis für Ihre Strecke.",
      },
      {
        title: "Buchen",
        text: "Geben Sie Ihre Daten ein; Ihre Anfrage erreicht uns über WhatsApp.",
      },
    ],
    mapEyebrow: "Transparente Preise",
    fixedBadge: "Festpreis",
    mapTitle: "Feste Streckenpreise",
    mapText:
      "Der Preis für jedes Gebiet steht im Voraus fest. Den Gesamtbetrag sehen Sie klar vor der Buchung.",
    whyTitle: "Warum wir?",
    why: [
      {
        title: "Festpreise",
        text: "Ein klarer, vorab festgelegter Preis für jede Strecke.",
      },
      {
        title: "Einfache Buchung",
        text: "In wenigen Schritten buchen, auch bequem mit dem Handy.",
      },
      {
        title: "Komfortable Fahrzeuge",
        text: "Bequeme Optionen passend zu Personen und Gepäck.",
      },
    ],
    ctaTitle: "Planen Sie Ihre Reise",
    ctaText: "Die Preisberechnung dauert nur eine Minute.",
    ctaButton: "Preis berechnen",
    jsonLdDescription:
      "Privater VIP-Transfer ab Flughafen, Hotels und zwischen Städten in und um Izmir.",
  },
  googleReviews: {
    eyebrow: "Google-Bewertungen",
    title: "Das sagen unsere Gäste",
    subtitle: "Echte Gästebewertungen von Google.",
    ratingLabel: "Google-Bewertung",
    basedOn: "Basierend auf {count} Google-Bewertungen",
    starsAria: "{rating} von 5 Sternen",
    readAll: "Alle Bewertungen auf Google lesen",
  },
  vehiclesPage: {
    title: "Unsere Transferfahrzeuge",
    subtitle:
      "Jedes Fahrzeug wird mit Fahrer angeboten. Der Preis wird für Ihre Route berechnet.",
    note: "Die Kapazitäten zeigen die maximale Anzahl an Personen und Koffern.",
    cta: "Mit diesem Fahrzeug berechnen",
  },
  about: {
    title: "Über uns",
    subtitle: "Sicherer, pünktlicher und komfortabler Service auf jeder Fahrt.",
    storyTitle: "Ihre Reise beginnt bei uns",
    story: [
      "Wir bieten private Fahrzeuge mit Fahrer für Flughafen-, Hotel- und Städtetransfers in und um Izmir.",
      "Unser Ziel ist, dass Sie bequem und stressfrei ankommen. Wir zeigen den Preis vorab und machen die Buchung in wenigen Schritten möglich.",
    ],
    valuesTitle: "Unsere Werte",
    values: [
      {
        title: "Sicherheit",
        text: "Die Sicherheit unserer Fahrgäste steht an erster Stelle.",
      },
      {
        title: "Pünktlichkeit",
        text: "Wir respektieren Ihre Zeit und richten uns nach Ihrem Plan.",
      },
      {
        title: "Komfort",
        text: "Eine entspannte Fahrt mit gepflegten Fahrzeugen und professionellen Fahrern.",
      },
    ],
  },
  faq: {
    title: "Häufige Fragen",
    subtitle: "Antworten auf Ihre Fragen.",
    items: [
      {
        q: "Wie werden die Preise berechnet?",
        a: "Der Preis für den Flughafentransfer steht für jedes Gebiet im Voraus fest und hängt vom Fahrzeug ab. Er gilt für beide Richtungen. Den Gesamtbetrag sehen Sie vor der Buchung. Für Gebiete, die nicht in der Liste stehen, schreiben Sie uns gern per WhatsApp.",
      },
      {
        q: "Wie buche ich?",
        a: "Wählen Sie Start, Ziel, Datum, Uhrzeit und Personenzahl, dann Ihr Fahrzeug, und geben Sie Ihre Daten ein. Ihre Anfrage erreicht uns über WhatsApp und unser Team bestätigt die Buchung mit Ihnen.",
      },
      {
        q: "Welche Fahrzeuge gibt es?",
        a: "Wir haben Fahrzeuge mit unterschiedlicher Kapazität für Ihre Personen und Ihr Gepäck. Die aktuelle Liste finden Sie auf der Seite Fahrzeuge.",
      },
      {
        q: "Was gilt für große Gruppen?",
        a: "Online-Preise werden für Personenzahlen bis zur Fahrzeugkapazität berechnet. Für größere Gruppen kontaktieren Sie uns bitte per Telefon oder WhatsApp.",
      },
      {
        q: "Wie bezahle ich?",
        a: "Die Zahlungsart wird bei der Bestätigung Ihrer Buchung mit unserem Team geklärt.",
      },
      {
        q: "Kann ich meine Buchung ändern oder stornieren?",
        a: "Für Änderungen oder Stornierungen melden Sie sich mit Ihrer Buchungsnummer per WhatsApp oder Telefon bei uns.",
      },
    ],
    stillTitle: "Noch Fragen?",
    stillText: "Schreiben Sie uns, wir helfen gern.",
  },
  contact: {
    title: "Kontakt",
    subtitle: "Erreichen Sie uns für Buchungen und Fragen.",
    phone: "Telefon",
    email: "E-Mail",
    address: "Adresse",
    whatsapp: "WhatsApp",
    whatsappText: "Schreiben Sie uns auf WhatsApp für eine schnelle Antwort.",
    formTitle: "Nachricht senden",
    formName: "Ihr Name",
    formMessage: "Ihre Nachricht",
    formSend: "Per WhatsApp senden",
    formHint: "Ihre Nachricht öffnet sich fertig in WhatsApp.",
    formNameError: "Bitte geben Sie Ihren Namen ein.",
    formMessageError: "Bitte geben Sie Ihre Nachricht ein.",
  },
  prices: {
    title: "Preisliste",
    subtitle: "Feste Transferpreise zwischen dem Flughafen Izmir Adnan Menderes und den Zielen. Der Preis gilt in beide Richtungen.",
    route: "Ziel",
    ask: "Preis anfragen",
    note: "Die Preise gelten pro Fahrzeug und sind fest. Für Ziele außerhalb der Liste fragen Sie den Preis per WhatsApp an.",
    cta: "Preis berechnen und buchen",
    search: "Ziel suchen…",
    empty: "Keine Ergebnisse.",
  },
  currency: {
    label: "Währung",
    note: "Beträge in anderen Währungen sind Richtwerte. Der feste Preis gilt in türkischen Lira (TL).",
  },
  account: {
    title: "Mein Konto",
    subtitle: "Melden Sie sich an oder erstellen Sie ein neues Konto.",
    loginTab: "Anmelden",
    registerTab: "Registrieren",
    name: "Vollständiger Name",
    email: "E-Mail",
    password: "Passwort",
    passwordHint: "Mindestens 8 Zeichen.",
    submitLogin: "Anmelden",
    submitRegister: "Konto erstellen",
    working: "Bitte warten…",
    welcome: "Willkommen, {name}",
    logout: "Abmelden",
    deleteAccount: "Mein Konto löschen",
    deleteConfirm: "Ihr Konto und Ihre Bewertungen werden dauerhaft gelöscht. Buchungsdaten werden nur für die gesetzliche Aufbewahrungsfrist gespeichert. Sind Sie sicher?",
    deleteConfirmYes: "Ja, Konto löschen",
    deleteCancel: "Abbrechen",
    deleted: "Ihr Konto wurde gelöscht.",
    myBookings: "Meine Buchungen",
    noBookings: "Noch keine Buchungen mit Ihrem Konto verknüpft.",
    consent: "Mit der Kontoerstellung bestätigen Sie, dass Sie den KVKK-Datenschutzhinweis und die Datenschutzerklärung gelesen haben.",
    status: {
      PENDING: "Ausstehend",
      CONFIRMED: "Bestätigt",
      COMPLETED: "Abgeschlossen",
      CANCELLED: "Storniert",
    },
    errors: {
      invalid_credentials: "E-Mail oder Passwort falsch.",
      email_taken: "Mit dieser E-Mail existiert bereits ein Konto. Bitte melden Sie sich an.",
      weak_password: "Das Passwort muss mindestens 8 Zeichen lang sein.",
      invalid_request: "Bitte füllen Sie alle Felder korrekt aus.",
      rate_limited: "Zu viele Versuche. Bitte versuchen Sie es später erneut.",
      generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    },
  },
  reviews: {
    title: "Kundenbewertungen",
    subtitle: "Das sagen Kunden, die unseren Service genutzt haben.",
    empty: "Noch keine Bewertungen. Schreiben Sie die erste!",
    average: "{avg} / 5 · {n} Bewertungen",
    write: "Bewertung schreiben",
    ratingLabel: "Ihre Bewertung",
    textLabel: "Ihr Kommentar",
    textPlaceholder: "Erzählen Sie von Ihrem Transfer (mindestens 10 Zeichen).",
    submit: "Bewertung senden",
    sending: "Wird gesendet…",
    thanks: "Danke! Ihre Bewertung wird nach der Freigabe veröffentlicht.",
    loginPrompt: "Melden Sie sich an oder erstellen Sie ein Konto, um eine Bewertung zu schreiben.",
    loginCta: "Anmelden / Registrieren",
    errors: {
      invalid_request: "Ihre Bewertung braucht mindestens 10 Zeichen und eine Sternewertung.",
      has_pending: "Sie haben bereits eine Bewertung, die auf Freigabe wartet.",
      rate_limited: "Zu viele Versuche. Bitte versuchen Sie es später erneut.",
      unauthorized: "Bitte melden Sie sich an, um eine Bewertung zu schreiben.",
      generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    },
  },
  footer: {
    tagline: "Premium VIP-Transfers in und um Izmir.",
    explore: "Entdecken",
    contactTitle: "Kontakt",
    languages: "Sprache",
    rights: "Alle Rechte vorbehalten.",
    legalLinks: {
      kvkk: "KVKK-Datenschutzhinweis",
      privacy: "Datenschutzerklärung",
      cookies: "Cookie-Richtlinie",
      terms: "Nutzungs- und Buchungsbedingungen",
    },
    legalUpdated: "Zuletzt aktualisiert",
    legalNote:
      "Dies ist eine Übersetzung zur Information. Im Falle von Abweichungen ist die türkische bzw. englische Originalfassung maßgeblich.",
    consentPre: "Mit Ihrer Buchung bestätigen Sie, dass Sie den",
    consentAnd: "und die",
    consentPost: "gelesen haben.",
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Die gesuchte Seite wurde verschoben oder hat nie existiert.",
    home: "Zur Startseite",
  },
};
