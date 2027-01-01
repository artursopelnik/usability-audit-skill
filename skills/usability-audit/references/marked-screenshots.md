# Marked screenshots

One HTML file next to the screenshot, nothing to install. Copy the template, put in your own marks, open the file in a browser and take a screenshot of it for the report.

- **Picture:** replace `SCREENSHOT` with the file name of the screenshot, in the same folder.
- **Position:** `left`, `top`, `width` and `height` in percent of the picture. A mark must not reach beyond the edge.
- **Letter:** the letter of the finding, on the mark and in the list below.
- **Missing word:** add the class `x` and write the word into the box. It gets a dashed frame where the word belongs.
- **Text from the page:** write `&` as `&amp;`, `<` as `&lt;` and `>` as `&gt;`, so a label is shown as text and never runs as code. Add no scripts and nothing that loads from the internet.
- **Colour `--c` by severity:** 4 `#b3261e`, 3 `#b45309`, 2 `#7a6200`, 1 `#5f6368`

```html
<!doctype html><html lang="en"><meta charset="utf-8"><title>Marked screenshot</title>
<style>
*{box-sizing:border-box;margin:0}
body{font:16px/1.4 system-ui,sans-serif;color:#17172b;background:#fff;padding:24px;width:max-content;max-width:100%}
figure{position:relative;display:inline-block}
img{display:block;max-width:100%}
.m{position:absolute;border:3px solid var(--c);border-radius:8px;box-shadow:0 0 0 2px #fff}
.x{border-style:dashed;background:#fff;color:var(--c);font-weight:700;display:flex;align-items:center;justify-content:center}
b{position:absolute;left:-15px;top:-15px;min-width:28px;height:28px;padding:0 6px;border-radius:14px;background:var(--c);color:#fff;border:2px solid #fff;font-size:15px;line-height:24px;text-align:center}
ul{list-style:none;padding:0;margin-top:16px;width:0;min-width:100%}
li{margin-top:6px;text-wrap:pretty}
li strong{color:var(--c)}
</style>
<figure><img alt="" src="SCREENSHOT">
<div class="m" style="--c:#b45309;left:5%;top:20%;width:90%;height:8%"><b>A</b></div>
<div class="m x" style="--c:#7a6200;left:5%;top:60%;width:50%;height:8%"><b>B</b>Contact</div>
</figure>
<ul>
<li style="--c:#b45309"><strong>A.</strong> Make the phone number a link <strong>(severity 3, major)</strong></li>
<li style="--c:#7a6200"><strong>B.</strong> Add "Contact" to the menu <strong>(severity 2, minor)</strong></li>
</ul></html>
```
