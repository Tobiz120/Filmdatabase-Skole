# Filmdatabasen

En enkel nettside for å vise og behandle filmer fra en MySQL-database. Nettsiden støtter full CRUD-funksjonalitet (Create, Read, Update, Delete) og er bygget med Bootstrap for responsivt design.

## Teknologier

- **Frontend:** HTML, CSS, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via WAMP Server)
- **Ikoner:** Font Awesome 6
- **Lokal server:** WAMP Server (Windows, Apache, MySQL, PHP)

## Prosjektstruktur

```
Filmdatabase-Skole/
├── server.js           # Express backend med REST API
├── package.json        # Node.js avhengigheter
├── database.sql        # SQL for oppretting av database og testdata
├── .gitignore
├── README.md
└── public/             # Frontend-filer
    ├── index.html      # Landingsside – vis alle filmer
    ├── add.html        # Legg til ny film
    ├── edit.html       # Rediger eksisterende film
    ├── css/
    │   └── style.css   # Egendefinert styling
    └── js/
        ├── main.js     # Logikk for hjem-siden (les + slett)
        ├── add.js      # Logikk for å legge til film
        └── edit.js     # Logikk for å redigere film
```

## Database-struktur

Databasen inneholder to tabeller med en relasjon mellom dem:

| Tabell   | Kolonner                                                         |
|----------|------------------------------------------------------------------|
| Sjanger  | SjangerId (PK), Navn                                            |
| Film     | FilmId (PK), Tittel, Spilletid, Produksjonsar, Regissor, SjangerId (FK) |

**Relasjon:** Hver film tilhører én sjanger (`Film.SjangerId` → `Sjanger.SjangerId`).

## API-endepunkter

| Metode | Rute              | Beskrivelse                     |
|--------|-------------------|---------------------------------|
| GET    | /api/filmer       | Hent alle filmer med sjanger    |
| GET    | /api/filmer/:id   | Hent én film                    |
| POST   | /api/filmer       | Legg til ny film                |
| PUT    | /api/filmer/:id   | Oppdater eksisterende film      |
| DELETE | /api/filmer/:id   | Slett en film                   |
| GET    | /api/sjangre      | Hent alle sjangre               |

---

## Installasjon og oppsett

### Forutsetninger

- [Node.js](https://nodejs.org/) (v18 eller nyere)
- [WAMP Server](https://www.wampserver.com/) installert og kjørende (gir deg MySQL lokalt)

### Steg 1 — Start WAMP Server

1. Start **WAMP Server** fra skrivebordet eller Start-menyen.
2. Vent til WAMP-ikonet i systemstatusfeltet (ved klokken) blir **grønt**. Grønt betyr at alle tjenester (Apache og MySQL) kjører.
3. Hvis ikonet er **oransje** eller **rødt**, høyreklikk på det og velg **Restart All Services**.

> **Viktig:** WAMP må kjøre med grønt ikon hele tiden mens du bruker nettsiden. MySQL-databasen er en del av WAMP.

### Steg 2 — Klon prosjektet

```bash
git clone <din-repo-url>
cd Filmdatabase-Skole
```

### Steg 3 — Sett opp databasen via phpMyAdmin

WAMP kommer med **phpMyAdmin** — et nettbasert verktøy for å administrere MySQL-databaser.

1. Åpne nettleseren og gå til [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
2. Logg inn med:
   - **Brukernavn:** `root`
   - **Passord:** *(la feltet stå tomt — WAMP har som standard ingen passord for root)*
3. Klikk på **SQL**-fanen i toppmenyen.
4. Kopier alt innholdet fra filen `database.sql` og lim det inn i SQL-feltet.
5. Klikk **Kjør** (eller **Go**).
6. Du skal nå se `FilmDatabase` i venstre panel med tabellene `Film` og `Sjanger`.

**Alternativt — Importer filen direkte:**
1. Klikk på **Import**-fanen i phpMyAdmin.
2. Klikk **Velg fil** og naviger til `database.sql` i prosjektmappen.
3. Klikk **Kjør** (eller **Go**).

### Steg 4 — Konfigurer databasetilkobling

Åpne `server.js` og sjekk at databaseinnstillingene matcher WAMP-oppsettet ditt:

```javascript
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',              // WAMP bruker som standard tomt passord
    database: 'FilmDatabase'
}).promise();
```

> **Merk:** WAMP sin MySQL bruker som standard brukernavn `root` med **tomt passord**. Hvis du har endret passordet, skriv det inn i `password`-feltet.

### Steg 5 — Installer avhengigheter

Åpne en terminal/kommandolinje i prosjektmappen og kjør:

```bash
npm install
```

### Steg 6 — Start serveren

```bash
npm start
```

Du skal se meldingen: `Server kjører på http://localhost:3000`

### Steg 7 — Åpne nettsiden

Gå til [http://localhost:3000](http://localhost:3000) i nettleseren. Du skal se 17 filmer i tabellen.

---

## Veiledning: Bruke MySQL Workbench med WAMP

Hvis du foretrekker MySQL Workbench fremfor phpMyAdmin, kan du koble den til WAMP sin MySQL-server:

### 1. Åpne MySQL Workbench

Start MySQL Workbench fra skrivebordet eller Start-menyen.

### 2. Opprett ny tilkobling

1. Klikk **+** ved siden av «MySQL Connections» på startsiden.
2. Fyll inn:
   - **Connection Name:** `WAMP Server` (valgfritt navn)
   - **Hostname:** `localhost`
   - **Port:** `3306`
   - **Username:** `root`
   - **Password:** Klikk **Store in Vault** og la feltet stå tomt (eller skriv passordet hvis du har satt et)
3. Klikk **Test Connection** — du skal se «Successfully made the MySQL connection».
4. Klikk **OK** for å lagre.

> **Merk:** WAMP må kjøre (grønt ikon) for at MySQL Workbench skal kunne koble til.

### 3. Kjør SQL-filen

1. Dobbeltklikk på den nye tilkoblingen for å åpne den.
2. Klikk **File** → **Open SQL Script...** og velg `database.sql`.
3. Klikk på **lyn-ikonet** (⚡) eller trykk `Ctrl + Shift + Enter` for å kjøre hele scriptet.

### 4. Verifiser databasen

1. I venstre panel (Navigator), klikk på **Schemas**-fanen.
2. Klikk på oppdater-ikonet hvis `FilmDatabase` ikke vises.
3. Du skal nå se `FilmDatabase` med tabellene `Film` og `Sjanger`.
4. Høyreklikk på `Film`-tabellen → **Select Rows – Limit 1000** for å se testdataene.

---

## Feilsøking

| Feilmelding | Årsak | Løsning |
|-------------|-------|---------|
| `ECONNREFUSED` | MySQL kjører ikke | Sjekk at WAMP-ikonet er grønt. Høyreklikk → Restart All Services. |
| `Access denied` | Feil passord | WAMP bruker som standard tomt passord. Sjekk `server.js`. |
| `Unknown database 'FilmDatabase'` | Databasen er ikke opprettet | Kjør `database.sql` i phpMyAdmin eller MySQL Workbench. |
| `Port 3306 in use` | En annen MySQL-instans kjører | Stopp andre MySQL-tjenester via Windows Services (`services.msc`). |
| WAMP-ikonet er oransje | En tjeneste startet ikke | Høyreklikk WAMP → Apache/MySQL → Service → Start. Sjekk at port 80 ikke er i bruk. |
