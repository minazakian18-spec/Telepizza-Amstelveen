# Blogfoto aanpassen

Elke blog heeft één foto. Die zie je op de blogpagina, op de homepage en bovenaan het artikel.
Overal wordt de foto liggend getoond in de verhouding **16:10** (op computer én telefoon).

## Snel een foto wisselen (via github.com)
1. Kies een foto, liefst **liggend, 1600 x 1000 pixels** (16:10), met het belangrijkste in het midden.
2. Ga naar de repository → branch `redesign-telepizza` → map `public/images/blog/` → **Add file → Upload files**. Noem de foto naar de blog, bijv. `kerst-vieren-amstelveen.webp`. Dezelfde naam = oude foto meteen vervangen.
3. Andere naam? Open `src/data/articles.ts` (of `articles-more.ts`), zoek de blog en pas `img:` aan, bijv. `img: '/images/blog/mijn-foto.jpg',`.
4. Valt er een stukje af? Zet onder `img:` bijvoorbeeld `imgPos: 'top',` (of `'bottom'`, `'left'`, `'right'`, `'50% 30%'`).
5. Pas `imgAlt:` aan met een korte omschrijving.
6. **Commit changes**. Binnen een paar minuten staat het live.

Of vraag het aan Claude: "zet deze foto bij de blog over …".
