# Rozpis chval a zpěvník – Křesťané Kuřim (mládež)

## Struktura souborů v repozitáři (`rozpis-chval`)
- `index.html` – rozpis pátků, vedoucí chval, správa setlistů/písní a admin režim s ukládáním přes GitHub API.
- `zpevnik.html` – plnohodnotný zpěvník (vyhledávání, filtry, transpozice, české/mezinárodní značení akordů, režim promítání, autoscroll, setlist a výběr podle tématu).
- `rozpis-data.js` – sdílená data rozpisu (`window.ROZPIS_DATA`).
- `zpevnik-data.js` – sdílená databáze písní (`window.ZPEVNIK_DATA`).
- `widget.js` – vložitelný widget „Tento týden“ pro hlavní web.
- `ai-proxy-worker.js` – volitelný Cloudflare Worker proxy pro AI vyhledávání podle tématu (drží API klíč mimo prohlížeč).

## Zapojení AI vyhledávání podle tématu
1. Nasaď `ai-proxy-worker.js` jako Cloudflare Worker a nastav v něm secret `GEMINI_API_KEY`.
2. Zkopíruj URL Workera do konstanty `AI_ENDPOINT` v souboru `zpevnik.html`.
