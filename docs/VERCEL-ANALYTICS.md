# Vercel Web Analytics

Dashboard: https://vercel.com/patyika1986s-projects/peters-digital-factory/analytics

## Aktivierung durch den Kontoinhaber
1. Projekt peters-digital-factory → Analytics → Enable (Web Analytics).
2. Nach der Aktivierung das aktuelle Production-Deployment erneut deployen. Vercel legt Analytics-Routen erst beim folgenden Deployment an.
3. Die eigene Domain öffnen und in Datenschutzeinstellungen Besucherstatistik erlauben. Ohne Einwilligung wird das Analytics-Skript nicht geladen.
4. Besucher und Seitenaufrufe erscheinen im Analytics-Dashboard. Werbeblocker und abgelehnte Einwilligung führen zu fehlenden Messungen.

## Eigene Ereignisse
Laut Vercel sind Custom Events nur mit Pro/Enterprise verfügbar. Kein Tarifwechsel oder kostenpflichtiges Add-on wurde bestellt. Auf Hobby sind Kontakt-Klicks und Anfrage-Ereignisse nur im Code vorbereitet, nicht als verfügbarer Dashboard-Bericht zugesichert.

Ereignisse: contact_phone_click, contact_email_click, contact_whatsapp_click, contact_tiktok_click, inquiry_accepted. Einziges eigenes Merkmal: page_type = website / campaign / example. Kein Ziel-Link, Kontaktwert, Nachrichteninhalt oder UUID wird als Ereignisparameter gesendet. URL-Query und Fragment werden über beforeSend entfernt. Erfolg bedeutet ausschließlich EmailJS-Annahme, nicht Postfacheingang oder Auftrag. Keine Erfolgsmessung allein durch Aufruf der Danke-Seite. Statistik und Anzeigenmessung sind getrennte Einwilligungen.

Vercel Hobby: gemäß aktueller Dokumentation 50.000 Events/Monat, 1 Monat Berichtszeitraum, keine Custom Events. Pro: nutzungsabhängige Analytics-Abrechnung; vor Tarifwechsel aktuelle Konditionen prüfen. Quelle: https://vercel.com/docs/analytics/limits-and-pricing

Consent: Auswahl maximal 180 Tage lokal, Widerruf jederzeit im Seitenfuß; dann Reload und keine weiteren Ereignisse. Enthalten auf Hauptseiten und zehn Branchenbeispielen. Nur Produktionsdomain, keine Vorschauhosts.

## Verifikation und Grenzen
Automatische Tests für Einwilligung, Datenminimierung, Kontakte und Deduplizierung. Erfolgreicher Versand wird nur nach EmailJS-OK an die Statistik übergeben. Keine Testanfrage an ein echtes Postfach und keine künstlichen Live-Events gesendet. Kontoseitige Aktivierung und tatsächlicher Dateneingang müssen im Dashboard bestätigt werden. Auftragsverarbeitung und internationale Übermittlung mit Vercel vom Betreiber prüfen.
