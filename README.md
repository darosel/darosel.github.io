# darosel.github.io

GitHub Pages för Darosel.Apps (domänens rot).

- `.well-known/apple-app-site-association`: universella länkar för CarSeek (`RV44BK95P7.com.sereman.carseek`,
  sökvägen `/carseek/p*`). Utan filändelse; `.nojekyll` gör att GitHub Pages publicerar `.well-known`.
- `carseek/p/`: sidan för "Dela plats" när mottagaren inte har CarSeek. Läser `lat`, `lon`, `n` (namn), `t` (typ),
  `pl` (plan) och `s` (sektion) i webbläsaren. `noindex`, inga spårare, ingen extern JS.
  TODO: App Store-länken i `carseek/p/app.js` (`APP_STORE_URL`) när appen är publicerad.
- `carseek/` (startsida), `carseek/privacy/` (integritetspolicy) och `carseek/support/` (FAQ): fem språk (sv, fi, nb,
  da, en) efter `navigator.language`, `?lang=` eller språkväljaren. Gemensamt i `carseek/assets/` (`site.css`,
  `site.js`, `logo.svg`). Ingen extern JS. Obs: universella länken `/carseek/p*` matchar även `/carseek/privacy/`.
- Startsidan har egen stil och logik: `carseek/assets/home.css` och `home.js`. TODO vid släpp: fyll i `APP_STORE_URL`
  överst i `home.js`, då byts "Kommer snart" mot Apples märke. Video och bilder: `carseek/media/<namn>-<språk>`.
