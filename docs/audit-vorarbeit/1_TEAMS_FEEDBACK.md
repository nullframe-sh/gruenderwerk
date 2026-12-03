# Teams-Nachricht zu GründerWerk

> Zum Kopieren in den Kurs-Chat. Nur `[Name]` anpassen, alles andere kann so raus.

---

Hey [Name],

ich hab mir GründerWerk in Ruhe angeschaut – Respekt. 25 Branchen, echtes deutsches Steuer- und Gesellschaftsrecht, Immobilien, Lebensweg ab 14, Dynastie … und das alles läuft einfach im Browser, ohne eine einzige Dependency und sogar mit Unit-Tests. Die Diorama-Räume sehen richtig charmant aus, und man merkt, wie viel Herzblut und Fachwissen drinsteckt.

Du wolltest ehrliches Feedback, deshalb meine vier größten Hebel:

1. **Einstieg entschlacken:** Auf dem Startscreen konkurrieren gut 20 Buttons, Toggles und Modi, bevor man eine Sekunde gespielt hat. „Weiterspielen“ + „Neues Spiel“ (Branche wählen, los) würde reichen. Holding, Rivalen, Gilden und Lebensweg könnten nach und nach im Spiel freigeschaltet werden – dein Einsteiger-Modus und der „Rote Faden“ sind dafür schon die perfekte Basis.
2. **Ruhigeres Indie-Tycoon-Design:** Weniger Emojis und Ausrufezeichen, dafür Farben aus deinen eigenen Raumbildern (Creme, Holz, Terrakotta) statt Lila-Pink-Verlauf. Dann sieht es sofort nach *deinem* Spiel aus.
3. **Klare Navigation:** Im Spiel liegen bis zu fünf Leisten übereinander, und manche Tabs öffnen Seiten, andere Pop-ups. Eine HUD-Leiste plus Raum-Navigation bringt viel Ruhe rein.
4. **README:** Den Browser-Link mit 2–3 Screenshots ganz nach oben, die `curl | bash`-Installer eher nach unten.

Ich hab mir dazu ein paar Notizen mit konkreten Code-Stellen gemacht. Wenn du Lust hast, schick ich dir gern ein ausführlicheres UX-/Design-Review mit Code-Ideen – oder bastel mal einen kleinen Vorher/Nachher-Entwurf für den Startscreen. Ganz unverbindlich, sag einfach Bescheid.

Viele Grüße

---

## Optional: kurze Folgenachricht, falls er Lust auf den Entwurf hat

> Dazu `audit/screenshots/vergleich-startscreen.png` und `vergleich-spiel-zentrale.png` anhängen, bei Interesse auch `audit/ux-vorschlag-demo.patch`.

Hey [Name], ich hab den Startscreen-Entwurf mal im echten Code ausprobiert, Bilder hängen dran. Neues Spiel geht damit in zwei Klicks, alle Optionen sind noch da, nur unter „Weitere Optionen“. Dazu die warme Palette aus deinen Raumbildern. Alle Tests laufen weiter durch. Wenn du magst, schick ich dir den Patch, dann kannst du es auf einem eigenen Branch anklicken und rauspicken, was dir gefällt. Ist nur ein Vorschlag, dein Spiel bleibt dein Spiel.
