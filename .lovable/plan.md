# Chat-Bearbeitung, Postfach-Fächer, Arbeitsvertrag aus dem Postfach, bessere KI-Antworten

## 1. Nachricht bearbeiten im Chat (übersichtlicher)
- Beim Klick auf den Stift öffnet sich statt der winzigen Box in der Sprechblase ein großes, deckendes Fenster (kein Durchscheinen), ca. 700 px breit.
- Großes Textfeld (mind. 12 Zeilen, wächst mit), Absätze bleiben exakt sichtbar.
- Klare Knöpfe „Abbrechen" und „Speichern"; Strg+Enter speichert, Esc bricht ab.
- Die Stift-/Löschen-Knöpfe an der Nachricht werden größer und gut sichtbar statt halb transparent.

## 2. Schreibbox im Chat größer
- Eingabefeld startet mit ca. 5 Zeilen und wächst automatisch bis etwa zur halben Bildschirmhöhe mit, danach scrollt es.
- Absätze (Enter mit Umschalt) bleiben sichtbar; die Vorschlagsleiste wird deckend statt transparent.
- Gleiches für das Antwortfeld im Postfach (größer, wächst mit).

## 3. Fächer im Postfach
- Links über der Liste neue Fächer, Startvorschlag: „Keine Antwort", „Call", „Arbeitsvertrag erhalten", „Tot".
- Jede Unterhaltung kann einem Fach zugeordnet werden (Auswahl im geöffneten Verlauf, als Farbmarke in der Liste sichtbar).
- Doppelklick auf ein Fach → Name umbenennen; außerdem Fach hinzufügen und löschen (Löschen entfernt nur die Zuordnung, keine Mails).
- Klick auf ein Fach filtert die Liste; Anzahl pro Fach wird angezeigt.

## 4. Arbeitsvertrag direkt aus dem Postfach
- Im geöffneten Verlauf neuer Knopf „Arbeitsvertrag erstellen".
- Kleines Fenster: Firma (vorausgewählt), Beschäftigungsart, Name, Anschrift, Startdatum, Stundenlohn/Gehalt – soweit bekannt automatisch aus Bewerbung/Mail vorausgefüllt.
- Nutzt die vorhandenen Standardverträge der Firma; Vorschau, dann als PDF erzeugen und mit einem Klick als Anhang an die Antwort hängen.
- Nach dem Versand wird die Unterhaltung automatisch ins Fach „Arbeitsvertrag erhalten" gelegt (abschaltbar).

## 5. KI-Antworten mit echtem Kontext
Heute bekommt der Chat-Vorschlag nur die letzten 8 Nachrichten und allgemeine Stilwerte – daher die dünnen Antworten. Das Postfach hat gar keinen Vorschlag.
- Chat: Vorschlag bekommt den gesamten Verlauf (bis ca. 60 Nachrichten), Profil, Auftrags-/Terminstand, Vertragsstatus, Wissensbasis und deine früheren Korrekturen.
- Postfach: neuer Knopf „Antwort entwerfen" – nutzt den kompletten Mailverlauf mit dieser Person, Bewerbungsdaten, Fach, Firma und Signatur.
- Optionales Stichwortfeld „Was soll rein?" (z. B. „Termin Donnerstag 14 Uhr, Vertrag kommt morgen") – die KI formuliert daraus eine vollständige Antwort, die auf jede offene Frage der letzten Mail eingeht.
- Knöpfe „Kürzer", „Ausführlicher", „Förmlicher" zum Nachschärfen; nichts wird ohne deinen Klick gesendet.
- Stärkeres Modell für diese Entwürfe.

## Wati.io (Antwort, kein Umbau)
- Wati ist ein offizieller Anbieter für die WhatsApp Business API (Meta-Partner): gemeinsames Team-Postfach, Vorlagen, Massennachrichten, Chatbots.
- Nutzung: Konto bei Wati anlegen, Meta-Business-Konto verifizieren (Firmendokumente), eine eigene Nummer verbinden, die nicht in der normalen WhatsApp-App läuft, Anzeigename prüfen lassen, Vorlagen genehmigen lassen.
- Sperren: Über die offizielle API gibt es keine Sperren wegen „inoffizieller Nutzung" – aber Meta sperrt bzw. drosselt trotzdem, wenn Empfänger blockieren/melden, besonders bei Kaltakquise ohne Einwilligung. Weniger Risiko gilt nur bei Nachrichten an Leute, die zugestimmt haben.
- Kosten: monatliche Wati-Gebühr plus Meta-Gebühren pro Gespräch.
- Alternative: WhatsApp lässt sich auch direkt in dieses Portal einbinden (ohne Wati), mit Postfach-Anbindung – gerne als eigener späterer Schritt.

## Technische Details
- Edit-Dialog: shadcn Dialog mit deckendem bg-card, Textarea auto-grow; Icon-Buttons ohne opacity-0.
- Composer: auto-resize Textarea (min 5 rows, max 50vh), opake Suggestion-Leiste.
- Neue Tabellen (additive Manual-Migration): `mail_folders (id, tenant_id, name, color, sort, created_at)` und `mail_thread_folders (peer_email, kind, folder_id, updated_at)`, RLS nur Admin, Caller per caller_can_see_mail.
- Vertrag: Wiederverwendung der Vorlagen aus contract-templates + bestehende PDF-Erzeugung; Upload in `mail-attachments`, Referenz in lead_messages.attachments (signed URLs).
- KI: `getAiSuggestion` serverseitig Verlauf selbst laden statt Client-slice(-8); neue Server-Funktion für Postfach-Entwurf; Interview-Fakten/Teamnotiz-Blöcke anhängen; Gateway-Modell auf stärkeres Modell für Entwürfe, Streaming.
