# Geosynt Trade – strona firmowa

Statyczna strona (HTML/CSS/JS, bez frameworka i bez kroku budowania) dla GEOSYNT-TRADE Sp. z o.o.

## Struktura

- `index.html` – cała strona główna (Start, O firmie, Oferta, Realizacje, Blog, Kontakt)
- `styles.css` – style, responsywny układ
- `script.js` – menu mobilne
- `polityka-prywatnosci.html` – szablon polityki prywatności (do uzupełnienia)

## Podgląd lokalny

Otwórz `index.html` w przeglądarce, albo uruchom z katalogu projektu:

```powershell
python -m http.server 8000
```

i wejdź na http://localhost:8000.

## Do zrobienia przed publikacją

- Zdjęcia: w sekcjach „O firmie” i „Realizacje” są placeholdery – podmień na własne zdjęcia (`<div class="placeholder-img">`).
- Polityka prywatności: uzupełnić treść i zatwierdzić przez administratora danych.
- Formularz kontaktowy: obecnie tylko pokazuje komunikat, bez wysyłki. Podłącz backend lub usługę formularzy (np. Formspree, Netlify Forms) w atrybucie `action`.
- Blog: linki prowadzą do wpisów na obecnej stronie; po migracji zmień na lokalne podstrony.
- Sitemap / robots.txt / favicon – dodać przy publikacji.
- Hosting: np. serwer statyczny, Netlify, Cloudflare Pages lub GitHub Pages.
