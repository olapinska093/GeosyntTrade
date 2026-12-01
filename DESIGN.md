# Design system – Geosynt Trade

Cel: wygląd zgodny z obecną stroną geosynt-trade.pl (ciemny granat, zieleń akcentu, ukośna siatka w hero, czysty układ kart, Montserrat).

## Zasady

1. Wartości (kolory, odstępy, typografia, promienie) są tylko w `src/styles/tokens.css`.
2. `src/styles/styles.css` używa wyłącznie zmiennych `var(--…)` – bez surowych kolorów.
3. Nowe kolory dodajemy najpierw do tokenów, potem używamy ich w komponentach.

## Tokeny

| Grupa | Token | Wartość | Użycie |
|---|---|---|---|
| Marka | `--color-dark` | `#151b20` | hero, nagłówek, stopka |
| Marka | `--color-dark-2` | `#2c2e43` | granat z obecnego paska |
| Marka | `--color-green` | `#6abf4b` | akcent, obwódki, przyciski |
| Marka | `--color-green-hover` | `#5aa83f` | hover, eyebrow, linki |
| Tekst | `--color-text` / `--color-heading` / `--color-muted` | `#1f2430` / `#151b20` / `#5b6270` | treść, nagłówki, opisy |
| Tło | `--color-bg` / `--color-bg-alt` | `#ffffff` / `#f2f5fa` | przemienne sekcje |
| Typografia | `--font-family` | Montserrat | cała strona |
| Typografia | `--text-h1` / `--text-h2` / `--text-h3` | fluid / fluid / 1.25rem | nagłówki |
| Kształty | `--radius-md`, `--radius-pill` | 12px, 999px | karty, przyciski |
| Cień | `--shadow-card` | lekki, granatowy | karty, realizacje |

## Komponenty

- **Przycisk** `.btn` – zielony, pełne zaokrąglenie; wariant `.btn-outline` na ciemnym tle.
- **Eyebrow** `.eyebrow` – mała, wersalikowa etykieta nad nagłówkiem sekcji.
- **Karta** `.card` – biała, zielona górna linia, cień.
- **Realizacja** `.project` – zdjęcie + podpis.
- **Hero** `.hero` – ciemne tło z ukośną siatką i zieloną linią przy tytule.

## Zmiana marki

Żeby zmienić kolor akcentu, edytuj tylko `--color-green` i `--color-green-hover` w `src/styles/tokens.css`.

## Strona design systemu

Żywy katalog elementów jest pod adresem `/design-system` (lokalnie: http://localhost:5173/design-system).

- Elementy są zdefiniowane w `src/design-system/elements.jsx` w tablicy `elements`.
- Nowy element = nowy wpis w tej tablicy (`id`, `title`, `group`, `classes`, `description`, `render`). Pojawi się na stronie z podglądem.
- Kolory wyświetlane na stronie są w tablicy `colors` w tym samym pliku. Trzeba je zsynchronizować z `src/styles/tokens.css`.
