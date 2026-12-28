# Lipóti nyomtatványok – munkaszabályok

- A felület nyelve magyar, a felhasználónak is magyarul kell írni, egyszerű, könnyen érthető nyelven.
- **Kötelező:** minden beszélgetés (válasz) végén le kell írni az éles linket:
  https://nyomtatvanyok.github.io/zarospapir
- A zárós papír forrása: `zarospapir/index.html` (egyetlen fájl, minden beágyazva).
- A súgók szervere: `zarospapir/sugo-apps-script.gs` (Google Apps Script webalkalmazás). A telepített „…/exec” címet a
  `zarospapir/index.html`-ben a `SUGO_API` állandóba kell írni.

## Vevői kérdőív (ajándék kávé)
- Vevői kérdőív boltonként: https://nyomtatvanyok.github.io/kerdoiv/<bolt-rövid-neve> ; szabályzat: …/kerdoiv/szabalyzat ; eladói beváltó: …/kerdoiv/bevaltas
- A `kerdoiv/` oldalakat NE kézzel szerkeszd: a „Lipóti – QR kérdőív és kávékód” Apps Script élő oldalaiból generálódnak
  (`Downloads\Vevo_kerdoiv_QR\gh_gen\general.js`). A háttér az Apps Script webalkalmazás (doPost / ?api=…).
- Változatszám: a `zarospapir/index.html` minden módosításakor a GitHub Action (`.github/workflows/valtozat.yml`) magától
  lépteti a `VALTOZAT` időbélyeget és a `VERZIO_SZAM`-ot (az oldal alján „V… · Frissítve: …”). Kézzel nem kell átírni.
- A szerverkód (`sugo-apps-script.gs`) minden módosításakor a `doGet` `verzio` szövegét is át kell írni (dátum + rövid leírás).
