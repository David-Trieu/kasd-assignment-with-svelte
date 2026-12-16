# Points of Interest – Full-Stack-App mit Karte

Web-App zum Sammeln und Erkunden von Orten (Points of Interest) auf einer interaktiven Karte. Einzelprojekt im Modul zur Webentwicklung an der OTH Regensburg, Sommersemester 2023.

Das Repository enthält beide Teile der App:

| Ordner | Inhalt |
|---|---|
| [`svelte-part/`](svelte-part) | Frontend mit SvelteKit und TypeScript |
| [`hapi-part/`](hapi-part) | Backend und REST-API mit hapi.js und MongoDB |

Der Stand des Backends vor der Svelte-Umstellung liegt im Repo [kasd-assignment](https://github.com/David-Trieu/kasd-assignment).

## Funktionen

- Orte mit Kategorie, Beschreibung, Koordinaten und Bildern anlegen
- Interaktive Karte mit Leaflet, Übersicht, Galerie und Wetter am Ort
- Statistiken als Diagramme, zum Beispiel Orte pro Kategorie und Nutzerzahl
- Registrierung und Login mit JWT
- REST-API mit Validierung (Joi) und Swagger-Dokumentation
- Bild-Upload über Cloudinary
- API-Tests mit Mocha und Chai

## Technik

SvelteKit · TypeScript · Vite · Leaflet · Frappe Charts · Node.js · hapi.js · MongoDB/Mongoose · JWT · Joi · Swagger · Mocha/Chai · ESLint/Prettier

## Starten

Backend (benötigt eine `.env` mit MongoDB-URL, Cookie-Passwort und Cloudinary-Zugang):

```bash
cd hapi-part && npm install && npm run dev
```

Frontend:

```bash
cd svelte-part && npm install && npm run dev
```
