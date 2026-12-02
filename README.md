# Geosynt Trade – strona firmowa (React + Vite)

Strona firmy GEOSYNT-TRADE Sp. z o.o. zbudowana w React (Vite) z routingiem React Router.

## Uruchomienie

Wymagane: Node.js 20+.

```powershell
npm install
npm run dev
```

Strona będzie dostępna pod http://localhost:5173.

Podgląd wersji produkcyjnej lokalnie:

```powershell
npm run build
npm run preview
```

## Panel administratora

Panel jest pod adresem **/geosynt-admin** (np. http://localhost:8081/geosynt-admin). Nie ma linku w menu. Wymaga hasła. W konfiguracji zapisujesz tylko jego hash (`ADMIN_PASSWORD_HASH`), nigdy samo hasło. W panelu można dodawać i edytować:
- **Blog** – wpisy, zdjęcie główne, treść (`## nagłówek`, `- punkt`, pusta linia = nowy akapit),
- **Realizacje** – zdjęcia z podpisami (ta sama galeria na stronie głównej i na `/realizacje`),
- **Mapa** – handlowcy i wykonawcy przypisani do województw.

Dane są w bazie SQLite (`data/geosynt.db`), a zdjęcia w `data/uploads/`. Przy pierwszym uruchomieniu baza dostaje przykładowe dane z `src/data/`. Później zmiany rób tylko w panelu.

Ustawienie hasła:

1. Wygeneruj hash (program zapyta o hasło, min. 12 znaków):

```powershell
node server/hash-password.js
```

2. Skopiuj `.env.example` do `.env` i wklej wynik do `ADMIN_PASSWORD_HASH=`:

```powershell
Copy-Item .env.example .env
```

Plik `.env` nie trafia do repozytorium. Jeśli hasło kiedykolwiek trafiło do pliku w projekcie, wygeneruj nowy hash i zmień go.

Bezpieczeństwo: hasło jest w bazie tylko jako hash scrypt, logowanie ma limit 5 prób na 15 minut, ciasteczko sesji jest HttpOnly i SameSite=Strict, a sesja wygasa po 12 godzinach. Przed publikacją w internecie: HTTPS (np. Traefik) i `NODE_ENV=production`, wtedy ciasteczko dostaje flagę Secure.

## Uruchomienie lokalne (dev)

Dwa okna terminala:

```powershell
$env:ADMIN_PASSWORD_HASH="scrypt:..."; npm run server
```

```powershell
npm run dev
```

Strona: http://localhost:5173, panel: http://localhost:5173/geosynt-admin. Vite przekazuje `/api` na port 3001.

## Docker

Obraz buduje stronę i uruchamia serwer Node (strona + API + panel) na jednym porcie:

```powershell
docker compose up -d --build
```

Strona będzie dostępna pod http://localhost:8081 (port zmieniono z 8080, bo był zajęty). Dane są w `./data` na dysku, więc przeżywają przebudowę kontenera.

Zatrzymanie:

```powershell
docker compose down
```

## Struktura

- `src/data/content.js` – dane firmy, menu, linki stopki i przykładowe realizacje (dane startowe bazy).
- `src/data/blog.js`, `src/data/regions.js` – przykładowe wpisy i przedstawiciele (dane startowe bazy). Późniejsze zmiany rób w panelu.
- `server/` – serwer Express: API, logowanie do panelu, baza SQLite (`server/db.js`).
- `src/pages/Admin.jsx` – panel administratora.
- `src/App.jsx` – routing: `/` (strona główna), `/produkty`, `/wykonawstwo`, `/realizacje`, `/blog`, `/blog/:slug`, `/kontakt`, `/polityka-prywatnosci`.
- `src/components/` – `Header`, `Footer`, `Gallery` (z lightboxem), `CookieBar`.
- `src/pages/` – `Home`, `Contact`, `Privacy`.
- `src/styles/tokens.css` – kolory, czcionki, odstępy (design tokens). Opis w `DESIGN.md`.
- `src/styles/styles.css` – style komponentów.
- `public/assets/img/` – zdjęcia i logo skopiowane z obecnej strony.

## Do zrobienia przed publikacją

- **Formularz kontaktowy** (`src/pages/Contact.jsx`) tylko pokazuje komunikat, nic nie wysyła. Podłącz usługę (np. Formspree) albo backend w funkcji `onSubmit`.
- **Polityka prywatności** (`src/pages/Privacy.jsx`) to szablon do uzupełnienia i zatwierdzenia przez administratora danych.
- **Zdjęcia blogowe** mają po 2–3 MB. Warto je zmniejszyć przed wdrożeniem.
- **Przypisanie opisów do zdjęć** w realizacjach zrobiono po kolejności z oryginalnej strony. Warto to sprawdzić.
- **Blog** linkuje do wpisów na obecnej stronie. Po migracji zmień linki na lokalne podstrony.
