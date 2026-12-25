# AzubiStarter – Netlify-Projekt

## Was enthalten ist
- Startseite im For-You-Feed-Stil mit Beispielbeiträgen
- Demo-Profile, Folgen, Likes und lokale Nachrichten
- Profilbearbeitung und Beitragserstellung
- bisheriger Lebenslauf-/Anschreiben-Helfer
- Abo-Seite mit Stripe Checkout (1,99 € pro Monat) und dem geplanten Plus-Modell: Verifizierungsabzeichen nach Prüfung, gekennzeichnete Beitrags-Boosts, Profil hervorheben, Profilbesucher sehen und Video-Uploads


## Geschäftsmodell: AzubiStarter Plus
- **Ein Tarif:** 1,99 € pro Monat, monatlich kündbar. Keine komplizierten Stufen und keine Bezahlschranke für die Kern-Community.
- **Kostenlos:** Feed, normale Beiträge, Likes, Kommentare, Folgen, Nachrichten und Basisprofil.
- **Plus:** Verifizierungsabzeichen nach echter Prüfung; monatliche Beitrags-Boosts mit sichtbarer Kennzeichnung; zeitlich begrenzte Profil-Hervorhebung; datenschutzkonforme Besucherübersicht; kurze Video-Uploads.
- **Fairness-Regeln:** Bezahlen darf keine Verifizierung ersetzen. Boosts müssen als Werbung/Promotion erkennbar sein. Besucher können eine datenschutzfreundliche Einstellung erhalten, mit der sie nicht in Besucherlisten erscheinen.
- **Vorgeschlagene Grenzen zum Start:** z. B. 3 Beitrags-Boosts pro Monat, 1 Profil-Hervorhebung für 7 Tage pro Monat und kurze Videos mit klarer Laufzeit-/Dateigrößenbegrenzung. Diese Kontingente sind Produktvorschläge und noch nicht technisch umgesetzt.
- **Wirtschaftlichkeit:** 1,99 € ist ein Bruttopreis, nicht der Betrag, der vollständig bei dir ankommt. Umsatzsteuer, Zahlungsgebühren, Rückerstattungen und Betriebskosten reduzieren den Erlös. Beobachte deshalb Conversion, Kündigungsquote und Kosten pro aktivem Nutzer, bevor du Werbung einkaufst.

## Lokal starten
Voraussetzungen: Node.js 20 oder neuer.

```bash
npm install
npx netlify dev
```

Ohne Stripe-Umgebungsvariablen bleibt der Checkout absichtlich deaktiviert und zeigt eine verständliche Fehlermeldung.

## Netlify veröffentlichen
1. Projekt in ein eigenes GitHub-Repository hochladen oder den Projektordner mit Netlify verbinden.
2. In Netlify das Repository importieren.
3. Build command leer lassen; Publish directory auf `.` setzen.
4. Unter Site configuration → Environment variables die folgenden Werte setzen:
   - `STRIPE_SECRET_KEY` – Stripe Secret Key (niemals in HTML/Frontend eintragen)
   - `STRIPE_PRICE_ID` – Stripe Price-ID eines wiederkehrenden Preises von 1,99 EUR pro Monat (der Betrag muss in Stripe exakt so angelegt sein)
   - `STRIPE_WEBHOOK_SECRET` – Signing secret des Stripe-Webhooks
   - optional `SITE_URL` – öffentliche HTTPS-Adresse der Website, falls Netlify `URL` nicht bereitstellt
5. In Stripe einen wiederkehrenden Preis über 1,99 EUR/Monat anlegen.
6. In Stripe als Webhook-Endpunkt eintragen:
   `https://DEINE-DOMAIN/.netlify/functions/stripe-webhook`
7. Mindestens diese Events aktivieren:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
8. Den Webhook-Signing-Secret als `STRIPE_WEBHOOK_SECRET` in Netlify hinterlegen.
9. Nach dem Setzen/Ändern der Variablen neu deployen.

## Wichtige Produktionsgrenzen – bitte vor echtem Verkauf lösen
Dies ist noch kein vollständiges soziales Netzwerk und keine fertige Abo-Mitgliederverwaltung:
- Profile, Likes und Nachrichten sind aktuell nur im jeweiligen Browser gespeichert; sie werden nicht zwischen Nutzern/Geräten synchronisiert.
- Beispielprofile und Beispielposts sind Demo-Inhalte.
- Video-Uploads sind in der Demo nur lokal und stark begrenzt; für echte öffentliche Videos braucht es einen sicheren Uploadspeicher/CDN und Moderation.
- Der Stripe-Checkout kann echte wiederkehrende Zahlungen erstellen, wenn die Stripe-Konfiguration stimmt. Der Webhook prüft Stripe-Signaturen, speichert den Abo-Status aber noch NICHT in einer Datenbank.
- Es gibt noch keine Anmeldung, keine sichere Zuordnung einer Zahlung zu einem Nutzer und keine serverseitige Premium-Zugriffskontrolle. Daher dürfen noch keine exklusiven Premium-Funktionen als bezahlt freigeschaltet werden. Die fünf Plus-Funktionen sind derzeit nur als Angebot beschrieben, nicht live umgesetzt.
- Ein Redirect auf `?abo=erfolgreich` ist kein Zahlungsnachweis. Premium-Zugriff darf ausschließlich nach serverseitiger Prüfung der Stripe-Webhooks und Datenbank erfolgen.

## Vor dem Launch in Deutschland
- Impressum und Datenschutzerklärung mit den tatsächlichen Betreiber-/Kontaktangaben ergänzen.
- AGB, Widerrufsbelehrung und klare Angaben zu Preis, Abrechnungsintervall, Kündigung und Laufzeit rechtlich prüfen lassen.
- Datenschutzkonzept, Lösch- und Auskunftsprozesse sowie Einwilligungen für optionale Cookies/Tracking einrichten.
- Melde-/Blockierfunktion, Moderation, Community-Regeln und Jugendschutz/Alterskonzept für Nutzerinhalte vorsehen.
- Keine echten personenbezogenen Daten oder Zahlungsdaten in Demo-LocalStorage speichern.

## Technische Checks
JavaScript wurde syntaktisch geprüft. Ein echter Live-Test der Netlify-Funktionen und Stripe-Zahlungen ist erst nach Einrichtung der Zugangsdaten und Deployment möglich.
