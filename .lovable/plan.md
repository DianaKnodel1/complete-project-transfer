# Plan: Mehr Mitarbeiter durchs Onboarding bringen

## Ausgangslage
- Der Kennenlerncall findet vor der Registrierung statt; danach bleiben viele bei „Vertrag“ oder „Perso“ hängen.
- Im Chat steht nur „Hallo X! Willkommen im Team!“.
- Nur ca. 5 von 20 Firmen haben einen eigenen Mail-Absender. Für die anderen kann das Portal nicht zuverlässig mailen.
- Den Fortschritt siehst du schon in den Bewerbungen bzw. bei den Mitarbeitern. Dafür kommt nichts Neues dazu.

## Schritt 1 – Gesamtauftritt seriöser machen
Wo es hakt, ist klar: Nach Mail, Call und Registrierung brechen viele das Onboarding mit Vertrag und Ausweis ab oder fangen es gar nicht an. Deshalb überarbeiten wir alles, was der Mitarbeiter nach der Registrierung sieht, damit es vertrauenswürdig wirkt:
- einheitliches Firmenbild mit Logo, Firmenname und Farben der jeweiligen Firma
- sauberer, fehlerfreier Text in der Sie-Form ohne Ausrufezeichen-Ton
- echter Ansprechpartner mit Name und Foto aus der Firmeneinstellung
- Impressum und Datenschutz jederzeit sichtbar
## Schritt 2 – Persönliche Begrüßung im Chat
Beispiel:
```text
Hallo Madeleine,

herzlich willkommen bei der IT-Agentur UG – schön, dass Sie dabei sind!
Ich bin Luisa Welken, Ihre Ansprechpartnerin, und begleite Sie bei den
ersten Schritten.

Damit wir Sie freischalten und Ihnen die ersten Aufträge geben können,
fehlen nur noch zwei Schritte (ca. 5 Minuten):

  1. Arbeitsvertrag prüfen und digital unterschreiben
  2. Identität mit Ihrem Ausweis bestätigen

Danach prüfen wir Ihre Angaben, meist am selben Werktag, und schalten
Sie frei.

        [ Onboarding jetzt fortsetzen ]

Bei Fragen schreiben Sie mir einfach hier im Chat.

Viele Grüße
Luisa Welken · IT-Agentur UG
```
- Die Nachricht kommt vom Teamleiter, der bei der Firma hinterlegt ist (Name, Titel und Foto, z. B. Luisa Welken). Der Vorname des Mitarbeiters und der Firmenname werden automatisch eingesetzt.
- Den Text kannst du pro Firma im Firmenbereich bearbeiten.
- Der Button führt direkt zum offenen Schritt.
- Ist die Person bei einem Schritt schon weiter, nennt die Nachricht nur noch die Schritte, die fehlen.

## Schritt 3 – Aufbau der Onboarding-Seite
Wer noch nicht fertig ist, kommt nach dem Login direkt hierher. Auf jedem Bildschirm steht nur eine Aufgabe, und das Ganze ist fürs Handy gebaut.
```text
┌──────────────────────────────────────┐
│  IT-Agentur UG                       │
│  ● Vertrag ── ○ Ausweis ── ○ Freigabe│
│  Schritt 1 von 2 · ca. 3 Minuten     │
├──────────────────────────────────────┤
│  Ihr Arbeitsvertrag                  │
│  Minijob · Beginn nach Freigabe      │
│  [ Vertrag ansehen ]                 │
│  ☐ Ich habe den Vertrag gelesen      │
│  [ Unterschreiben und weiter → ]     │
├──────────────────────────────────────┤
│  🔒 Warum wir das brauchen  ▾        │
│  Ihre Ansprechpartnerin: Luisa Welken  │
│  [ Frage im Chat stellen ]           │
└──────────────────────────────────────┘
```
Der Ausweis-Schritt ist genauso aufgebaut: Vorder- und Rückseite direkt mit der Handykamera aufnehmen, mit Beispielbild und Hinweis „gut lesbar, keine Spiegelung“.

Box „Warum wir das brauchen“: kurz, sachlich, ohne Angst zu machen.
- Vertrag: Ein Arbeitsverhältnis braucht schriftlich festgehaltene Bedingungen (Nachweisgesetz).
- Ausweis: Arbeitgeber müssen die Identität prüfen, etwa für Sozialversicherung, Lohnsteuer und Mindestlohn-Dokumentation.
- Datenschutz (DSGVO): Wir nutzen die Daten nur für das Arbeitsverhältnis. Sie werden verschlüsselt übertragen und auf Servern in der EU gespeichert. Nur die Personalabteilung kann sie sehen, und wir geben sie nicht an Dritte weiter. Nach Ende der gesetzlichen Aufbewahrungsfrist werden sie gelöscht.
- Ein Link führt zur vollständigen Datenschutzerklärung der jeweiligen Firma, mit verantwortlicher Firma und Kontakt.
Diese Texte werden nur als Vorschlag eingebaut. Die Rechtstexte jeder Firma sollte deren Datenschutzverantwortlicher bzw. Anwalt bestätigen. Ich prüfe vorher, dass „EU-Server“ und „verschlüsselt“ für euren Server tatsächlich stimmen.

## Schritt 4 – Automatisch nachfassen
So läuft es ab, am Beispiel einer Person, die sich registriert und dann nichts mehr tut:
```text
Tag 0   Registrierung → Begrüßung von Luisa Welken im Chat
+24 h   Chat: "Kurze Erinnerung: Ihr Vertrag liegt bereit …"
        + Mail, falls die Firma einen eigenen Absender hat
+3 Tage zweite, persönliche Erinnerung (anderer Text)
+7 Tage letzte Erinnerung; danach Hinweis bei dir in der Liste
        "Onboarding offen seit 7 Tagen" → du entscheidest manuell
```
- Die Erinnerungen stoppen sofort, sobald der offene Schritt erledigt ist oder die Person gesperrt oder abgelehnt wurde.
- Nie mehr als eine Erinnerung pro Tag, und keine Erinnerung wird doppelt verschickt.
- Hat die Firma keinen Absender, gibt es nur die Chat-Erinnerung (und eine Handy-Benachrichtigung, wenn erlaubt). Es wird nie über den Absender einer fremden Firma gemailt.
- Dein manuelles Nachfassen bleibt. Die Automatik deckt die vielen Standardfälle ab, damit niemand vergessen wird.
- Ein Schalter pro Firma schaltet das Nachfassen an oder aus, und die Texte sind bearbeitbar.

Zum Direktlink: Er ist nicht zwingend nötig. In den Erinnerungen steht dann ein normaler Link zur Login-Seite, so wie heute. Ein Direktlink würde den Login überspringen, bringt aber Risiken mit (z. B. eine weitergeleitete Mail) und mehr Aufwand. Deshalb lassen wir ihn weg. Stattdessen sieht man auf der Login-Seite gut sichtbar „Passwort vergessen?“, und nach dem Login geht es direkt zum offenen Schritt.

## Verworfen bzw. nicht nötig
- Eine eigene Übersicht, denn das zeigen die Tabs Bewerbungen und Mitarbeiter schon.
- Einen Kennenlerncall nach der Registrierung, denn er findet schon vorher statt.

## Weitere Ideen
- Zum Kennenlerncall gleich den Registrierungslink mitgeben und im Call gemeinsam den ersten Schritt machen.
- Erinnerungen über WhatsApp, später über respond.io.

## Technische Details
- Begrüßung: Den Trigger `send_welcome_chat_message` über eine additive Manual-Migration ersetzen. Der Text kommt aus `tenants.welcome_chat_message` mit Platzhaltern ({vorname}, {firma}, {teamleiter}, {link}); Absender ist profiles.team_leader_id, angezeigter Name tenants.team_leader_name, mit Fallback-Text und `is_system = true`. Die Systemnachricht-Erkennung in `list_chat_conversations` und `src/lib/chat-open-status.ts` gemeinsam anpassen (heute per LIKE '%Willkommen im Team!%').
- Weiterleitung: Das `_employee`-Layout leitet auf `onboarding.tsx` weiter, solange der Status nicht „angenommen“ ist. `onboarding.tsx` wird auf Schritt-Bildschirme mit der Datenschutz-Box umgebaut.
- Erinnerungen: Tabelle `onboarding_reminders` (unique(user_id, stage)) und `/api/public/onboarding-reminder-cron` mit CRON_SECRET, eingetragen über `scripts/deploy.sh`. Chat als Systemnachricht, Mail über `src/lib/mail-template.ts` nur bei vorhandenem Firmen-Absender. Neues Feld `tenants.onboarding_reminders_enabled`.
- Tests: Zeitpunkte (24 h, 3 Tage, 7 Tage), Stopp bei erledigt oder gesperrt, nie doppelt, Mail nur mit Absender, Platzhalter.
- Alles ist additiv, es werden keine Daten gelöscht.
