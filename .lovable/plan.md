# Plan: Zwei Bewerbungs-Wege (E-Mail und Calendly) plus Fragen-Strecke

## Was bisher umgesetzt ist (Schritte 1–4 und 8)
- To-Do-Liste mit Zähler: fehlende Firmendaten und blockierte Verträge, inkl. „Vertrag neu erzeugen“ und sichtbarem Grund pro Mitarbeiter.
- Persönliche Begrüßung im Chat vom hinterlegten Teamleiter (pro Firma bearbeitbar).
- Aufgeräumte Onboarding-Seite mit Datenschutz-Box, Weiterleitung nach dem Login.
- Auffällige Chat-Bubble, Zähler im Browser-Tab, Benachrichtigungs-Abfrage.
- Bearbeitbare Onboarding-FAQ.

Noch NICHT umgesetzt: automatisches Nachfassen (Schritt 5), Mitarbeiterstimmen (6), Video (7), die 7 Tage bis zum Start überbrücken (9).
Bereits vorhanden aus früherer Arbeit: Erinnerungs-Mails „kein Termin gebucht“ (24 Std./3 Tage), „nicht erschienen“, „Registrierung offen“ (24 Std./3 Tage), „nach Absage neu buchen“. Diese laufen schon automatisch, wenn der jeweilige Zeitplan auf dem Server aktiv ist – das prüfen wir als Erstes.

## Die zwei Wege – pro Landingpage wählbar
Im Landing-Generator gibt es schon die Einstellung „Terminbuchung: Calendly / intern / aus“. Darauf bauen wir auf, damit es zwei klare Modi gibt:

```text
Modus E-Mail                         Modus Calendly
Bewerbung                            Bewerbung
  ↓                                    ↓
„Vielen Dank für Ihre Bewerbung“     Fragen-Strecke (1 Frage pro Bildschirm)
(kein Terminlink)                      ↓
  ↓                                  Termin direkt im Portal buchen (Calendly eingebettet)
Du schreibst per Postfach              ↓
(KI-Entwurf + Bausteine)             Bestätigungsseite mit Teamleiter, Ablauf, FAQ
  ↓                                    ↓
Call → Registrierung → Onboarding    Erinnerung vor dem Termin → Call → Registrierung
```

- Modus E-Mail: Danke-Seite und Danke-Mail ohne Termin, Bewerber landet im Postfach-Fach „Neu – anschreiben“, damit keiner vergessen wird.
- Modus Calendly: Termin wird direkt nach der Bewerbung gebucht; wer nicht bucht, bekommt die vorhandenen Erinnerungen.

## Fragen-Strecke („eine Frage pro Bildschirm“)
- 4–6 kurze Fragen, große Antwort-Knöpfe, Fortschrittsbalken („Frage 2 von 5“).
- Beispiele: Wie viele Stunden pro Woche? Ab wann verfügbar? Smartphone/PC vorhanden? Deutschkenntnisse? Wie haben Sie von uns erfahren?
- Fragen pro Firma im Admin bearbeitbar; Antworten erscheinen beim Bewerber im Profil und fließen in KI-Antworten ein.
- Am Ende: „Passt zu uns“-Seite mit Foto des Teamleiters und zwei Wegen:
  a) Termin buchen (Kennenlerncall), oder
  b) Sofort starten: direkt im Portal registrieren (siehe offene Frage).

## Ideen, um die Quote zu erhöhen
- Sofort-Bestätigung per Mail mit Kalendereintrag, Foto und Name des Teamleiters.
- Erinnerung 24 Std. und 1 Std. vor dem Call (Mail), mit Ein-Klick-Umbuchen statt Absage.
- Nach dem Call: Registrierungs-Link mit vorausgefüllten Daten, damit nichts doppelt eingetippt wird.
- Abbrecher der Fragen-Strecke (Mail schon eingegeben) bekommen nach einigen Stunden einen Link „Hier weitermachen“.
- Quoten-Übersicht pro Landingpage: Bewerbung → Fragen fertig → Termin → erschienen → registriert → Onboarding fertig. So sehen wir genau, wo Leute verloren gehen.

## Offene Fragen zum Besprechen
1. Soll „Sofort starten“ (ohne Call) erlaubt sein, oder bleibt der Kennenlerncall vor der Registrierung Pflicht?
2. Welche Fragen sollen standardmäßig rein?
3. Schritt 5/6/7/9 danach einzeln besprechen.

## Technische Details
- `landing_pages.booking_mode` erweitern um Modus „email“ (ohne Termin), bestehende Werte bleiben; Danke-Mail in `application-received-resend.server.ts` je Modus.
- Neue Tabelle für Fragen pro Tenant/Landing und Antworten pro Bewerbung (additive Migration, RLS admin-only, Insert nur über öffentlichen Endpunkt mit Magic-Token).
- Fragen-Strecke als Schritt in `bewerbung.index.tsx`, Calendly eingebettet mit vorausgefülltem Namen/Mail; Buchung kommt über vorhandenen `calendly-webhook`.
- Funnel-Zahlen aus vorhandenen Bewerbungs-/Termin-/Profil-Daten in `admin.statistiken`.
