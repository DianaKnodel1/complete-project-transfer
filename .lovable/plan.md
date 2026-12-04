# Plan: Mehr Mitarbeiter durchs Onboarding bringen

## Ausgangslage
- Der Kennenlerncall findet vor der Registrierung statt; danach bleiben viele bei „Vertrag“ oder „Perso“ hängen.
- Im Chat steht nur „Hallo X! Willkommen im Team!“.
- Nur ca. 5 von 20 Firmen haben einen eigenen Mail-Absender. Für die anderen kann das Portal nicht zuverlässig mailen.
- Den Fortschritt siehst du schon in den Bewerbungen bzw. bei den Mitarbeitern. Dafür kommt nichts Neues dazu.

## Schritt 1 – Mit echten Daten prüfen, wo sie abspringen (nur lesen)
Pro Mitarbeiter der letzten 30 Tage: wann registriert, letzter Login, wie oft eingeloggt, Vertrag geöffnet oder unterschrieben, Perso hochgeladen, Chat gelesen. Ergebnis ist ein Trichter, z. B. 37 → 20 → 8 → 4. Ich gebe dir dafür einen fertigen Befehl für das Backend.

## Schritt 2 – Persönliche Begrüßung im Chat
Beispiel:
```text
Hallo Madeleine,

herzlich willkommen bei der IT-Agentur UG – schön, dass Sie dabei sind!
Ich bin Joan Weber, Ihre Ansprechpartnerin, und begleite Sie bei den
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
Joan Weber · IT-Agentur UG
```
- So entsteht sie: Vorname, Firmenname und Ansprechpartner (der zuständige Personalleiter) werden automatisch eingesetzt.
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
│  Ihre Ansprechpartnerin: Joan Weber  │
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

## Schritt 4 – Automatisch nachfassen, angepasst an eure Absender
Wozu, wenn du schon manuell nachfasst? Das Portal übernimmt die immer gleichen Erinnerungen, ohne dass jemand daran denken muss. Dein manuelles Nachfassen bleibt für die Fälle, die wirklich Aufmerksamkeit brauchen.
- Zuerst über den Chat im Portal. Das geht für alle Firmen, auch ohne Mail-Absender. Mitarbeiter, die das erlaubt haben, bekommen zusätzlich eine Benachrichtigung aufs Handy bzw. in den Browser.
- Eine Mail geht nur dort raus, wo die Firma einen Absender hat. Für die anderen erscheint die Person in deiner Nachfass-Liste mit dem Hinweis „kein Absender – manuell schreiben“.
- Zeitpunkte: nach 24 Stunden, nach 3 Tagen und nach 7 Tagen. Die Erinnerungen stoppen, sobald der Schritt erledigt ist oder die Person gesperrt wurde, und nie kommen zwei an einem Tag.

Was „Direktlink“ heißt: Die Nachricht enthält einen persönlichen Link. Ein Klick öffnet sofort den offenen Schritt, zum Beispiel „Ausweis hochladen“, ohne Passwort-Suche oder Zurücksetzen. Der Link gilt einmalig und nur kurze Zeit. Viele springen genau beim Login ab, weil sie das Passwort vergessen haben.

## Verworfen bzw. nicht nötig
- Eine eigene Übersicht, denn das zeigen die Tabs Bewerbungen und Mitarbeiter schon.
- Einen Kennenlerncall nach der Registrierung, denn er findet schon vorher statt.

## Weitere Ideen
- Zum Kennenlerncall gleich den Registrierungslink mitgeben und im Call gemeinsam den ersten Schritt machen.
- Erinnerungen über WhatsApp, später über respond.io.

## Technische Details
- Begrüßung: Den Trigger `send_welcome_chat_message` über eine additive Manual-Migration ersetzen. Der Text kommt aus `tenants.welcome_chat_message` mit Platzhaltern ({vorname}, {firma}, {ansprechpartner}, {link}), mit Fallback-Text und `is_system = true`. Die Systemnachricht-Erkennung in `list_chat_conversations` und `src/lib/chat-open-status.ts` gemeinsam anpassen (heute per LIKE '%Willkommen im Team!%').
- Weiterleitung: Das `_employee`-Layout leitet auf `onboarding.tsx` weiter, solange der Status nicht „angenommen“ ist. `onboarding.tsx` wird auf Schritt-Bildschirme mit der Datenschutz-Box umgebaut.
- Direktlink: ein einmaliges Token mit Ablaufzeit (eigene Tabelle). Eine Public-Route prüft es und meldet die Person per Magic-Link an.
- Erinnerungen: Tabelle `onboarding_reminders` (unique(user_id, stage)) und `/api/public/onboarding-reminder-cron` mit CRON_SECRET, eingetragen über `scripts/deploy.sh`. Chat als Systemnachricht, Mail über `src/lib/mail-template.ts` nur bei vorhandenem Firmen-Absender.
- Tests: Zeitpunkte (24 h, 3 Tage, 7 Tage), Stopp bei erledigt oder gesperrt, nie doppelt, Mail nur mit Absender, Platzhalter.
- Alles ist additiv, es werden keine Daten gelöscht.
