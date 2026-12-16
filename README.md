# Toolbox

Mobilna aplikacija za proizvodnju i kontrolu. Radi bez interneta.

- **ISO 286**: upis „20h7” ili „h7” daje provrt i osovinu, „Promijeni” za drugu toleranciju, nalijeganje, skica, preporuke, provjera izmjerene mjere
- **ISO 2768-1/-2**: duljine, radijusi i skošenja, kutovi, oblik i položaj
- **ISO 13920**: zavarene konstrukcije (A–D, E–H)
- **Navoji**: metrički, UNC, UNF, G (BSPP), R/Rc (BSPT), NPT, trapezni Tr; prepoznavanje navoja iz izmjerenog promjera i koraka
- **Ostalo**: inči ↔ mm, kutovi, Ra ↔ N

## Instalacija na Android

1. Na mobitelu otvorite **Releases** ovog repozitorija (desno na naslovnici) i preuzmite **Toolbox.apk** iz najnovije verzije.
2. Otvorite preuzetu datoteku. Ako Android pita, dopustite instalaciju iz tog izvora (preglednik ili Datoteke).
3. Za novu verziju samo preuzmite i instalirajte novi APK. Postojeća aplikacija se nadograđuje.

## Instalacija na iPhone / iPad

1. U Safariju otvorite https://lajtmanleopold-oss.github.io/toolbox/
2. Dodirnite **Dijeli** (kvadrat sa strelicom) → **Dodaj na početni zaslon** → **Dodaj**.
3. Ikona Toolbox pojavi se na početnom zaslonu. Aplikacija se otvara preko cijelog zaslona i radi bez interneta.

Nove verzije se preuzimaju same kod sljedećeg otvaranja uz internet.

Za web adresu treba jednom uključiti GitHub Pages: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Kako nastaje APK

Svaka promjena na grani `main` pokreće `.github/workflows/android.yml`. GitHub tada:
- sastavi `www/index.html` iz mape `src/`,
- zapakira ga Capacitorom u Android aplikaciju,
- potpiše je i objavi pod Releases.

Izrada traje oko 5 minuta (kartica **Actions**).

## Izmjene

- Logika i tablice: `src/tol.js` (ISO 286/2768/13920), `src/threads.js` (navoji)
- Izgled i ekrani: `src/app.html`
- Lokalni pregled: `python3 build.py`, zatim otvorite `www/index.html`

## Potpis

`signing/keystore.b64` je ključ za potpis APK-a. Isti ključ mora ostati, inače se nova verzija ne može instalirati preko stare. Ključ je javan jer je repozitorij javan. Za interni alat to je prihvatljivo. Za objavu na Google Playu treba novi ključ spremljen u GitHub Secrets.

Vrijednosti prema ISO 286-1/-2 (do 500 mm), ISO 2768, ISO 13920, ISO 261/724, ISO 228-1, ISO 7-1, ASME B1.1, ASME B1.20.1 i ISO 2904. Mjerodavni su crtež i važeće izdanje norme.
