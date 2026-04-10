# Filmdatabasen

En enkel nettside for å vise og behandle filmer fra en MySQL-database. Nettsiden støtter full CRUD-funksjonalitet (Create, Read, Update, Delete) og er bygget med Bootstrap for responsivt design.

## Teknologier

- **Frontend:** HTML, CSS, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Ikoner:** Font Awesome 6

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
- [MySQL](https://dev.mysql.com/downloads/) installert og kjørende
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (anbefalt for å administrere databasen)

### Steg 1 — Klon prosjektet

```bash
git clone <din-repo-url>
cd Filmdatabase-Skole
```

### Steg 2 — Sett opp databasen (se veiledning nedenfor)

Kjør filen `database.sql` i MySQL Workbench for å opprette databasen og testdataene.

### Steg 3 — Konfigurer databasetilkobling

Åpne `server.js` og endre passord-feltet til ditt MySQL root-passord:

```javascript
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'DITT_PASSORD_HER',   // <-- endre dette
    database: 'FilmDatabase'
}).promise();
```

### Steg 4 — Installer avhengigheter

```bash
npm install
```

### Steg 5 — Start serveren

```bash
npm start
```

### Steg 6 — Åpne nettsiden

Gå til [http://localhost:3000](http://localhost:3000) i nettleseren.

---

## Veiledning: Koble til MySQL Workbench

Her er en steg-for-steg veiledning for å sette opp databasen via MySQL Workbench.

### 1. Åpne MySQL Workbench

Start MySQL Workbench fra skrivebordet eller Start-menyen.

### 2. Koble til MySQL-serveren

- Klikk på **Local instance MySQL** (eller din tilkobling) på startsiden.
- Skriv inn passordet ditt hvis du blir bedt om det (dette er passordet du satte da du installerte MySQL).
- Klikk **OK** for å koble til.

> **Huskeregel:** Brukernavnet er vanligvis `root`, og passordet er det du valgte under MySQL-installasjonen.

### 3. Kjør SQL-filen

**Metode A — Åpne filen direkte:**
1. Klikk **File** → **Open SQL Script...** i menyen.
2. Naviger til prosjektmappen og velg `database.sql`.
3. Klikk **Open**.
4. Klikk på **lyn-ikonet** (⚡) i verktøylinjen, eller trykk `Ctrl + Shift + Enter` for å kjøre hele scriptet.

**Metode B — Kopier og lim inn:**
1. Åpne en ny Query-fane med **File** → **New Query Tab** (eller `Ctrl + T`).
2. Kopier alt innholdet fra `database.sql` og lim det inn.
3. Klikk ⚡ eller trykk `Ctrl + Shift + Enter`.

### 4. Verifiser at databasen ble opprettet

1. I venstre panel (Navigator), klikk på **Schemas**-fanen.
2. Klikk på **oppdater-ikonet** (🔄) hvis `FilmDatabase` ikke vises.
3. Du skal nå se `FilmDatabase` med tabellene `Film` og `Sjanger`.
4. Høyreklikk på `Film`-tabellen → **Select Rows – Limit 1000** for å se testdataene.

### 5. Finn ditt passord og koble appen

Passordet du brukte i steg 2 er det samme du skal sette i `server.js`:

```javascript
password: 'ditt_mysql_passord'
```

Hvis du ikke husker passordet:
- **Windows:** Åpne MySQL Installer → Reconfigure MySQL Server → sett nytt passord.
- **Mac:** Kjør `mysql -u root -p` i terminal og skriv passordet.

### 6. Test at alt fungerer

1. Lagre endringen i `server.js`.
2. Kjør `npm start` i terminalen.
3. Åpne [http://localhost:3000](http://localhost:3000) — du skal se 17 filmer i tabellen.

> **Vanlige feil:**
> - `ECONNREFUSED` — MySQL-serveren kjører ikke. Start den via MySQL Workbench (Server → Startup/Shutdown) eller Windows Services.
> - `Access denied` — Feil passord i `server.js`. Dobbeltsjekk at det matcher MySQL-passordet ditt.
> - `Unknown database` — Du har ikke kjørt `database.sql` ennå. Gå tilbake til steg 3.
