Bazopril — bazopril-co.vercel.app
Images this folder must contain before the site goes live
=========================================================

The HTML references exactly nine files by name. Drop your own files in with
these names and nothing else needs editing.

  bazopril-hero.webp                  hero, on the shelf card
  bazopril-2-bottles-guarantee.webp   price card, smallest pack     (#cost)
  bazopril-3-bottles-guarantee.webp   price card, 3 bottles         (#cost)
  bazopril-6-bottles-guarantee.webp   price card, 6 bottles         (#cost)
  bazopril-guarantee.webp             money-back seal               (#promise)
  bazopril-review-1.webp              customer story 1              (#whatpeoplesay)
  bazopril-review-2.webp              customer story 2              (#whatpeoplesay)
  bazopril-review-3.webp              customer story 3              (#whatpeoplesay)
  favicon.png                         tab icon and manifest icon

The bottle photograph supplied with the brief is already in this folder as
bazopril-hero.webp, so the site renders as soon as it is deployed. Replace
it if you have a cleaner cut-out — a transparent background suits it best,
because the bottle sits on a white card.

The hero also appears a second time further down, beside the instructions.
It is the same file, downloaded once.


THE SMALLEST PACK USES THE HERO IMAGE
-------------------------------------

The official site sells ONE bottle at $69, three at $177 and six at $294 —
there is no two-bottle pack — so the page is built around 1, 3 and 6.

The 1-bottle price card therefore uses bazopril-hero.webp, which is a single
bottle and matches what the card says. That means
bazopril-2-bottles-guarantee.webp is NOT used anywhere, and you do not need
to supply it.

If you would rather that card showed its own image, put a single-bottle
photograph in a file of any name you like and change the one <img> tag in
the #cost section.


A note on the review images
---------------------------

The official site publishes no star rating and no review count, and one of
its testimonials appears twice under the same name. The page therefore
presents your three review images as customer material supplied by the
seller and says so in writing, with the Federal Trade Commission's guidance
quoted alongside. Their alt text is deliberately general, because the page
does not assert what any individual customer experienced.

If your three files carry specific blood pressure numbers or before-and-after
claims, read that section before publishing. For a blood pressure product
those claims carry more weight than usual, and the FTC guidance quoted there
applies directly to them.


Shape and size
--------------

Any shape works, and the page handles two situations differently.

Standalone images — the hero, the guarantee seal, the review shots and the
bottle beside the instructions — cap the WIDTH and let the height run free,
so they keep their own proportions exactly. Nothing is cropped, stretched or
boxed in with empty bands, so a tall screenshot renders tall and a wide one
renders wide.

  hero                 240 px wide at most
  guarantee seal       272 px
  review screenshots   336 px
  bottle by the steps  224 px

The three price cards sit in a row, where one unusually tall file would drag
its neighbours' text down the card. Those slots are a fixed-height box and
the image is centred inside it at whatever size fits:

  price cards          176 px wide, 176 px tall box

Supply everything at roughly twice those figures so it stays sharp on a
retina screen — around 700 px wide for the review shots, 500 px for the hero
and the seal, 400 px for the price cards. Larger than that is wasted bytes.

The width and height in each <img> tag hold the slot open while the file
downloads, which is what keeps the layout from jumping as the page loads.
They need not match your file exactly; if your shapes are very different,
update the two numbers in the tag and the page will reserve exactly the
right space.


If you edit the stylesheet
--------------------------

css/style.css is the readable source, but index.html carries an inlined copy
of it inside a <style> block. That is deliberate: this is a single page, so
an external stylesheet shares its cache with nothing and only puts another
round trip in front of the first paint.

After editing css/style.css, re-inline it from the folder holding index.html:

  python3 - <<'EOF'
  import pathlib, re
  root = pathlib.Path(".")
  css = (root / "css/style.css").read_text()
  css = css.replace("../fonts/", "/fonts/")
  css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
  css = re.sub(r"\n\s*\n+", "\n", css).strip()
  html = (root / "index.html").read_text()
  html = re.sub(r"(<style>).*?(</style>)", lambda m: m.group(1) + "\n" + css + "\n" + m.group(2),
                html, flags=re.S)
  (root / "index.html").write_text(html)
  print("re-inlined", len(css), "bytes")
  EOF

The ../fonts/ rewrite matters: that path is correct inside /css/, but inlined
at the site root it points above the root and both fonts fail with no symptom
beyond the wrong typeface.


Hosting
-------

Both server configs ship, and each host reads only its own:

  .htaccess     Apache shared hosting, such as Hostinger
  vercel.json   Vercel

They do the same job: a one-year immutable cache on the fonts, images,
stylesheet and script, compression, and the security headers. Without one of
them a shared host falls back to roughly a seven-day cache, which Lighthouse
reports as "use efficient cache lifetimes". .htaccess is a hidden file, so
make sure your FTP client is set to show and upload dotfiles.


Format
------

.webp keeps the page fast. To convert:

  cwebp -q 82 bottle.png -o bazopril-hero.webp

The favicon stays a .png.