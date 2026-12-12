# Cellkollen

Peka på cellens delar – cellkärna, cellmembran, mitokondrie, ribosom, cytoplasma och växtcellens cellvägg, kloroplast och vacuol.

![Cellkollen](public/kort.png)

**Spela:** https://cellkollen.skolappar.org · **På Skolappar:** [skolappar.org/app/cellkollen](https://www.skolappar.org/app/cellkollen) · öppen källkod (MIT)

## Om appen

Cellkollen lär ut cellens delar och vad de gör, för biologi åk 7–9. En cell ritas upp i taget och eleven pekar på rätt del. I nivå 1 står delens namn och eleven letar rätt på den i djurens cell; i nivå 2 beskrivs i stället vad delen gör (”I vilken del bildas energi genom cellandning?” → mitokondrien); i nivå 3 är det en växtcell med cellvägg, kloroplast och vacuol. Frågan skrivs och läses upp, rätt svar blir grönt och ger en stjärna, och fel svar kostar inget – efter två försök visar Kotten var delen sitter. 15 uppgifter i tre nivåer. Ingen inloggning, ingen reklam, inga länkar ut. Faktan bygger på läroböckernas cellbiologi. Tränar Lgr22, biologi åk 7–9: ”Kroppens celler samt några organ och organsystem och deras uppbyggnad, funktion och samverkan.”

## Läroplanen

Cellkollen följer Lgr22 och tränar det här centrala innehållet:

- **Biologi, åk 7–9 – Kropp och hälsa:** Kroppens celler samt några organ och organsystem och deras uppbyggnad, funktion och samverkan. (BI.7-9.2.1)

## Om Skolappar

Cellkollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Cellkollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
