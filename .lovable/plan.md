# Deploy-Check (Stand 04.12.)

## Vorab geprüft
- Code fehlerfrei, alle 276 automatischen Tests bestanden, alles gespeichert.
- Neue Datenbank-Änderungen seit letztem Deploy (werden automatisch eingespielt, nur ergänzend, keine Daten gelöscht):
  - 20261202000000_storage_url_to_path.sql (falls noch nicht drin)
  - 20261204000000_mail_folders_memories_snippets.sql
  - 20261204020000_three_modes_quiz_and_auto_mails.sql
  - 20261204120000_onboarding_trust_todo_faq.sql

## Deploy (Portalserver .124)
```text
cd /opt/apps/portal && bash scripts/deploy.sh
crontab -l | grep -E 'auto-assign|lead-mailing' | sed -E 's/key=[^"& ]+/key=VERBORGEN/g'
```
Bei roten Migrationsfehlern stoppen und Ausgabe schicken.

## Danach testen
1. Login als Admin, 10 Min eingeloggt bleiben.
2. Registrierung mit Test-Mail: nur Name/Mail/Passwort, dann "Angaben ergänzen", Fortschrittsleiste.
3. Vertrag: Kernpunkte sichtbar, Unterschrift AG, Ausweis-Hinweis; blockierter Vertrag erscheint in To-Do.
4. Admin To-Do und FAQ bearbeiten.
5. Chat: Bubble/Zähler beim Mitarbeiter, Teamleiter-Begrüßung, großes Bearbeitungsfenster.
6. Postfach: Fächer anlegen/umbenennen, Baustein, KI-Entwurf, Vertrag als Anhang senden, Signatur.
7. Landingpage: Weg umschalten (E-Mail / Calendly / Fragen), Fragen-Strecke einmal durchlaufen.
8. Automatische Mails: Übersicht prüfen, alles steht auf aus.
9. Vertrag/Perso öffnen, "Verpasste Zuweisungen nachholen", Lead-Versand manuell starten.
