# Plan: Mehr Mitarbeiter durchs Onboarding bringen

## Was die Screenshots zeigen
- Viele Registrierte bleiben bei „Vertrag“ oder „Perso“ hängen, nur wenige sind „Freigegeben“.
- Fast alle haben im Chat nur die automatische Begrüßung „Hallo X! Willkommen im Team!“ – sonst nichts.
- Sie loggen sich nach der Registrierung kaum wieder ein und antworten nicht auf Mails.

## Schritt 1 – Erst prüfen, wo genau sie abspringen (mit echten Daten)
Abfrage auf dem Backend-Server (nur lesend), pro Mitarbeiter der letzten 30 Tage:
- Registriert am / letzter Login / wie oft eingeloggt
- Vertrag geöffnet? unterschrieben? Perso hochgeladen? abgelehnt?
- Haben sie die Begrüßungs- und Registrierungsmail erhalten (Zustellstatus)?
- Haben sie je eine Chatnachricht gelesen oder geschrieben?
Ergebnis: ein „Trichter“ (z. B. 37 registriert → 20 Vertrag offen → 8 Perso → 4 frei). Danach wissen wir, ob es an Mails, an der Seite selbst oder an fehlender Nachfassung liegt. Ich schicke dir dafür einen fertigen Befehl.

## Schritt 2 – Professionelle Begrüßung im Chat (Screenshot 3)
Statt „Hallo X! Willkommen im Team!“ eine seriöse, persönliche Nachricht mit:
- Anrede mit Namen und Firmenname, Name des Ansprechpartners
- Klare nächste Schritte: 1. Arbeitsvertrag prüfen und unterschreiben, 2. Ausweis bestätigen, 3. Freigabe → erste Aufträge
- Wie lange es dauert (ca. 5 Minuten) und ein direkter Button „Onboarding jetzt fortsetzen“
- Hinweis, dass man hier im Chat jederzeit Fragen stellen kann
- Pro Firma im Firmen-Bereich bearbeitbar (mit Platzhaltern wie {vorname}, {firma}, {ansprechpartner}); der jetzige Text bleibt als Rückfall.
Die Nachricht wird weiterhin als Systemnachricht markiert, damit der Chat-Status „Antwort offen“ unverändert richtig bleibt.

## Schritt 3 – Onboarding-Seite selbst einfacher machen
- Nach dem Login landet jeder, der noch nicht fertig ist, direkt im Onboarding (nicht auf dem Dashboard).
- Fortschrittsleiste „Schritt 2 von 3“ mit nur einer klaren Aufgabe pro Bildschirm.
- Auf dem Handy getestet (die meisten kommen vom Handy), Perso-Foto direkt mit Kamera.
- Kurze Erklärung, warum Vertrag und Ausweis nötig sind (gesetzlich, Datenschutz) – baut Vertrauen auf.

## Schritt 4 – Automatisches Nachfassen
Erinnerungen per Mail (und Chat), solange das Onboarding offen ist:
- nach 24 Std., nach 3 Tagen, nach 7 Tagen – jeweils mit Direktlink, der ohne Passwort-Suche zurück zum offenen Schritt führt
- stoppt sofort, sobald der Schritt erledigt ist oder der Mitarbeiter gesperrt/abgelehnt ist
- maximal eine Erinnerung pro Tag, nie doppelt
- Texte pro Firma bearbeitbar, im menschlichen, seriösen Ton

## Schritt 5 – Übersicht für dich und den Personalleiter
- In der Mitarbeiterliste: „hängt seit X Tagen bei Vertrag“, „zuletzt online vor …“, „Erinnerungen gesendet: 2“
- Filter „Onboarding offen > 2 Tage“ als Anrufliste für den Personalleiter
- Kennzahl oben: wie viele von den Registrierten diese Woche freigegeben wurden

## Weitere Ideen zum Brainstormen (nicht im ersten Schritt)
- Termin für einen 10-Min-Kennenlerncall direkt nach der Registrierung buchen lassen – wer einen Termin hat, springt deutlich seltener ab.
- WhatsApp-Erinnerung (später über respond.io), da Mails oft im Spam landen.
- Absenderdomain/Spam prüfen: Kommen die Mails überhaupt an? (Teil von Schritt 1)
- Vertrag erst nach dem Call zeigen, falls Leute vom Vertrag „abgeschreckt“ werden.

## Technische Details
- Begrüßung: Trigger `send_welcome_chat_message` (profiles) neu per additiver Manual-Migration; Text aus neuem Feld `tenants.welcome_chat_message` mit Platzhaltern, `is_system = true` bleibt; Fallback-Text behalten. `list_chat_conversations` und `src/lib/chat-open-status.ts` prüfen, dass die Begrüßung weiter als Systemnachricht zählt (heute u. a. per LIKE '%Willkommen im Team!%').
- Weiterleitung: `_employee`-Layout/`dashboard.tsx` → `onboarding.tsx`, solange Status nicht „angenommen“.
- Erinnerungen: neue Tabelle `onboarding_reminders` (user_id, stage, sent_at, unique(user_id, stage)) + Cron-Route `/api/public/onboarding-reminder-cron` mit CRON_SECRET, eingetragen durch `scripts/deploy.sh` wie der Lead-Cron; Versand über `src/lib/mail-template.ts`, Link mit bestehendem magic_token.
- Liste: Felder `last_sign_in_at`, Stufe, Tage in Stufe in der Admin-Abfrage für `admin.mitarbeiter.tsx`.
- Tests: Erinnerungsregeln (24h/3d/7d, Stopp bei erledigt/gesperrt, nie doppelt) und Platzhalter-Ersetzung.
- Keine Daten werden gelöscht; alles additiv, Deploy wie gewohnt.
