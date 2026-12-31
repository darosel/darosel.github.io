# darosel.github.io

GitHub Pages för Darosel.Apps (domänens rot).

- `.well-known/apple-app-site-association`: universella länkar för CarSeek (`RV44BK95P7.com.sereman.carseek`,
  sökvägen `/carseek/p*`). Utan filändelse; `.nojekyll` gör att GitHub Pages publicerar `.well-known`.
- `carseek/p/`: sidan för "Dela plats" när mottagaren inte har CarSeek. Läser `lat`, `lon`, `n` (namn), `t` (typ),
  `pl` (plan) och `s` (sektion) i webbläsaren. `noindex`, inga spårare, ingen extern JS.
  App Store-länken: `APP_STORE_URL` i `carseek/p/app.js`.
- `carseek/` (startsida), `carseek/privacy/` (integritetspolicy) och `carseek/support/` (FAQ): fem språk (sv, fi, nb,
  da, en) efter `navigator.language`, `?lang=` eller språkväljaren. Gemensamt i `carseek/assets/` (`site.css`,
  `site.js`, `logo.svg`). Ingen extern JS. Obs: universella länken `/carseek/p*` matchar även `/carseek/privacy/`.
- Startsidan har egen stil och logik: `carseek/assets/home.css` och `home.js`. App Store-länken: `APP_STORE_URL`
  överst i `home.js`. Apples märken per språk: `carseek/assets/badges/`. Video och bilder: `carseek/media/<namn>-<språk>`.
- Språkvalet sparas i localStorage `lang`, som delas med darosel-apps, weekspark-legal, dictamen-legal och keyharbor
  (samma domän).
