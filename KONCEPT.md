# Cellkollen – koncept

**Mål (en sak):** cellens delar och vad de gör.
**Målgrupp:** biologi åk 7–9 (BI.7-9.2.1).
**Kärnmekanik (touch först):** cellen ritas i kod och eleven *pekar på rätt del*.
Frågan står skriven och läses upp; rätt del blir grön. Ett tryck räcker – inget att läsa.

**Nivåer**
1. Djurens cell: delens namn ges ("Var sitter cellkärnan?") → peka på cellkärna, cellmembran,
   cytoplasma, mitokondrie, ribosom.
2. Djurens cell: funktionen beskrivs ("I vilken del bildas energi genom cellandning?") → peka.
   Frågan avslöjar aldrig delens namn (kontrolleras av `verify.cjs`).
3. Växtcellen: cellvägg, kloroplast, vacuol, cellkärna, cellmembran – namn och funktion blandat.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 uppgifter, en stjärna per rätt svar på första
försöket, "en runda till"-knapp via nivåknappen och slutrutan.

**Belöning barnet kan berätta om:** "Jag fick 15 stjärnor och hittade kloroplasten i växtcellen."

**Vad barnet lär:** att känna igen cellens delar och koppla varje del till sin funktion –
cellkärna (arvsmassa), mitokondrie (energi), ribosom (proteiner), cellmembran (in/ut),
cytoplasma, och växtcellens cellvägg/kloroplast/vacuol.

**Lgr22:** BI.7-9.2.1 – ”Kroppens celler samt några organ och organsystem och deras uppbyggnad,
funktion och samverkan.” (ordagrant ur katalogens `get_curriculum`).

**Varför iPad:** allt är ett tryck på en ritad yta; frågan läses upp så appen fungerar med ljudet
avstängt; inget scroll, inga konton, ingen reklam, inga länkar ut.

**Kotten** är maskoten: glad i start, firar i slutrutan, samma figur och färger som i familjen.

## Testplan (mätbara krav)
- Spelbar med bara fingrar; varje rätt del nåbar med ett tryck mitt i delen (elementFromPoint =
  rätt `data-del`) – kontrolleras för alla 15 uppgifter.
- Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768,
  768×1024, 390×844, 1440×900. Minsta knapp ≥ 44 px.
- Svensk text i elevens nivå; frågan står skriven OCH läses upp.
- Rätt svar = stjärna + grön markering; fel svar kostar ingen stjärna, efter två försök pulserar
  rätt del. Aldrig game over.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: delarna och deras funktion enligt läroböcker i biologi åk 7–9.

## Validering
Egenkontroll: konceptet träffar ett verkligt kunskapskrav (BI.7-9.2.1, ordagrant citerat),
mekaniken är ett tryck per uppgift (låg teknisk risk) och bygger på en redan testad form
(Kotten och kroppen för åk 4–6). Ingen `delegate_task`-agent fanns tillgänglig i cron-körningen;
bedömningen gjordes därför av byggaren och verifierades i stället med `verify.cjs` + spelad runda
i webbläsare.
