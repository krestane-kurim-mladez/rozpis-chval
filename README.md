# Rozpis chval a zpěvník – Křesťané Kuřim (mládež)

Kompletní opravená sada souborů pro rozpis pátků, zpěvník s akordy/transpozicí, stránku se samotnými slovy a vložitelný widget „Tento týden“.

## Soubory v balíčku
- `index.html` – rozpis pátků, přihlášení správce (`ADMIN_PASS_SHA256`), správa termínů a zpěvníku, ukládání na GitHub
- `rozpis-data.js` – data rozpisu (`window.ROZPIS_DATA`)
- `zpevnik.html` – plnohodnotný zpěvník (transpozice, CZ/INT značení, setlist, promítání, AI hledání podle tématu)
- `zpevnik-data.js` – databáze písní (`window.ZPEVNIK_DATA`)
- `slova.html` – zobrazení samotného textu písní bez akordů
- `widget.js` – vložitelný widget pro hlavní web (`<div id="chvaly-tyden"></div>` + `<script src="rozpis/widget.js"></script>`)
- `ai-proxy-worker.js` – Cloudflare Worker proxy pro AI vyhledávání podle tématu
