# Geosynt Trade – strona firmowa (React + Vite)

Strona firmy GEOSYNT-TRADE Sp. z o.o. zbudowana w React (Vite) z routingiem React Router.

## Uruchomienie

Wymagane: Node.js 20+.

```powershell
npm install
npm run dev
```

Strona będzie dostępna pod http://localhost:5173.

Produkcja:

```powershell
npm run build
npm run preview
```

Wynik budowania trafia do `dist/`. To statyczne pliki, więc można je wrzucić na dowolny hosting.

## Struktura

- `src/data/content.js` – cała treść (dane firmy, menu, realizacje, wpisy blogowe, linki stopki). Edytuj tutaj.
- `src/App.jsx` – routing: `/` (strona główna), `/kontakt`, `/polityka-prywatnosci`.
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
- **Routing na hostingu:** adresy `/kontakt` i `/polityka-prywatnosci` wymagają przekierowania na `index.html` na serwerze (SPA fallback). Przy GitHub Pages, Netlify lub Cloudflare Pages to zwykle jedna opcja do włączenia.
- **Blog** linkuje do wpisów na obecnej stronie. Po migracji zmień linki na lokalne podstrony.
