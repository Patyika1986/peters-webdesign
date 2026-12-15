# EmailJS-Formularversand

Service: service_ncpp0q7. Vorlage: template_osvroo9. Der Public Key ist ein öffentlicher Browser-Schlüssel.

Die Vorlage benötigt ausschließlich {{name}} und {{message}}. name enthält den Absendernamen. message enthält Name, E-Mail-Adresse für die Antwort, Leistung, Unternehmen, Telefon, Referenz und Nachricht. Empfänger im EmailJS-Dashboard fest auf peters-digital-factory@outlook.de setzen. Ein fester Betreff wie „Neue Anfrage – Peters Digital Factory“ genügt. Kein dynamisches Reply-To vorausgesetzt: Die Antwortadresse steht im Nachrichtentext und wird für eine Antwort kopiert. Variablen als Text verwenden, kein ungefiltertes Besucher-HTML.

Der Website-Code kann die Empfängereinstellung im EmailJS-Konto nicht ändern. Diese muss im Dashboard geprüft werden. Die beiden Template-Parameter steuern keinen Empfänger.

Versand direkt vom Browser an die EmailJS-REST-API, ohne externes SDK und ausschließlich nach expliziter Sendebetätigung. Alle elf Formulare senden nach Pflichtfeldprüfung direkt mit einem Klick. Es gibt keine Entwurfs- oder Vorschaufunktion. Branchenformulare senden Webdesign-Anfragen, keine Branchenbuchungen. Fehler bleiben im Formular sichtbar, Eingaben bleiben erhalten; Doppelklicks werden blockiert. Alternative Resend-Zustellung bleibt deaktiviert.

Gegebenenfalls im EmailJS-Konto den Ursprung https://peters-webdesign-nuernberg.peter-lakatos.chatgpt.site freigeben; spätere eigene Domain ergänzen. Kontingent und anbieterseitigen Spam-Schutz prüfen. Keine Private Keys im Frontend verwenden.

Automatisierte Tests prüfen die genau zwei Template-Felder, enthaltene Antwortadresse, Fehler und Doppelklickschutz mit simuliertem Versand. Kein realer Postfacheingang oder visueller Browsertest bestätigt. Nach Kontrolle des Empfängers eine reale Testanfrage absenden. Datenschutz-/Vertragsdetails vor öffentlichem Betrieb vervollständigen.

## Umstellung auf peters-digital-factory@outlook.de

Die Kontaktadresse im Website-Projekt wurde aktualisiert. Der tatsächliche Empfang über EmailJS ist damit noch nicht bestätigt.

1. In EmailJS unter Email Templates die Vorlage template_osvroo9 öffnen. To Email fest auf peters-digital-factory@outlook.de setzen und speichern. Falls „Use Default Email Address“ aktiv ist, den festen Empfänger verwenden beziehungsweise die Standardadresse entsprechend anpassen.
2. Unter Email Services den Dienst service_ncpp0q7 öffnen und prüfen, welches Outlook-Konto verbunden ist. Dieses Konto versendet die Nachrichten. Wenn auch der Versand über das neue Postfach erfolgen soll, den Dienst mit dem neuen Konto neu verbinden. Die Absenderadresse muss zum verbundenen Konto oder einem dort erlaubten Alias passen.
3. Das EmailJS-Anmeldekonto ist davon unabhängig; es muss nicht allein wegen einer neuen Empfängeradresse gewechselt werden.
4. Wird nur die bestehende Vorlage beziehungsweise der bestehende Dienst bearbeitet, können die bisherigen IDs und der öffentliche Schlüssel bleiben. Bei einem neuen Dienst, Template oder EmailJS-Konto müssen die neuen Werte in public/assets/emailjs-contact.js eingetragen werden.
5. Nach dem Speichern eine Testanfrage über die Webseite senden und den tatsächlichen Eingang im neuen Postfach einschließlich Spamordner prüfen. Eine Erfolgsmeldung der API allein bestätigt keinen Postfacheingang.

Kein Zugriff auf die internen EmailJS-Einstellungen vorhanden; verbundenes Versandkonto und aktueller Template-Empfänger wurden nicht eingesehen. Keine private Schlüssel oder Passwörter in den Chat senden.
