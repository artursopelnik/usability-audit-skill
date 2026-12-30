# Markierte Screenshots

Eine HTML-Datei neben dem Screenshot, ohne Installation. Vorlage kopieren, eigene Markierungen eintragen, im Browser öffnen und davon einen Screenshot für den Bericht machen.

- **Bild:** `src` ist der Dateiname des Screenshots, im selben Ordner.
- **Position:** `left`, `top`, `width` und `height` in Prozent des Bildes. Eine Markierung darf nicht über den Rand ragen.
- **Buchstabe:** der Buchstabe des Befunds, an der Markierung und in der Liste darunter.
- **Fehlendes Wort:** Klasse `x` dazu und das Wort in den Kasten schreiben. Er bekommt einen gestrichelten Rand an der Stelle, wo das Wort hingehört.
- **Text von der Seite:** `&` als `&amp;`, `<` als `&lt;` und `>` als `&gt;` schreiben, damit eine Beschriftung als Text erscheint und nie als Code läuft. Keine Skripte einbauen und nichts, was aus dem Internet lädt.
- **Farbe `--c` nach Schwere:** 4 `#b3261e`, 3 `#b45309`, 2 `#7a6200`, 1 `#5f6368`

```html
<!doctype html><html lang="de"><meta charset="utf-8"><title>Markierter Screenshot</title>
<style>
*{box-sizing:border-box;margin:0}
body{font:16px/1.4 system-ui,sans-serif;color:#17172b;background:#fff;padding:24px;width:max-content;max-width:100%}
figure{position:relative;display:inline-block}
img{display:block;max-width:100%}
.m{position:absolute;border:3px solid var(--c);border-radius:8px;box-shadow:0 0 0 2px #fff}
.x{border-style:dashed;background:#fff;color:var(--c);font-weight:700;display:flex;align-items:center;justify-content:center}
b{position:absolute;left:-15px;top:-15px;min-width:28px;height:28px;padding:0 6px;border-radius:14px;background:var(--c);color:#fff;border:2px solid #fff;font-size:15px;line-height:24px;text-align:center}
ul{list-style:none;padding:0;margin-top:16px;width:0;min-width:100%}
li{margin-top:6px;text-wrap:balance}
li strong{color:var(--c)}
</style>
<figure><img alt="" src="menu.png">
<div class="m" style="--c:#b45309;left:5%;top:20%;width:90%;height:8%"><b>A</b></div>
<div class="m x" style="--c:#7a6200;left:5%;top:60%;width:50%;height:8%"><b>B</b>Kontakt</div>
</figure>
<ul>
<li style="--c:#b45309"><strong>A.</strong> Telefonnummer antippbar machen <strong>(Schwere 3, groß)</strong></li>
<li style="--c:#7a6200"><strong>B.</strong> „Kontakt“ ins Menü aufnehmen <strong>(Schwere 2, klein)</strong></li>
</ul></html>
```
