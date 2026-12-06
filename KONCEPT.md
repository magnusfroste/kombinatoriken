# Kombinatoriken – gör en glass av varje sort

**Mål:** barnet ska systematiskt hitta *alla* kombinationer av två (och sedan tre) egenskaper, och veta när inget återstår – utan att appen säger hur många det finns.

**Målgrupp:** matematik åk 4–6 (9–12 år). Läsning är inget hinder; allt som sägs finns också som text, och rösten läser uppgiften.

**Kärnmekanik (touch först):** en glass byggs genom att trycka på en smak och sedan på en strut (nivå 3: även ett strössel). Varje ny kombination läggs på brickan. Trycker barnet på en kombination som redan finns sägs "Den glassen har du redan". När barnet tror att alla finns trycker det på **Klar**.

**Session:** 15 rundor à 30–90 sekunder, tre nivåer:
1. 3 smaker × 2 strutar = 6 glassar
2. 4 smaker × 2 strutar = 8 glassar
3. 3 smaker × 2 strutar × 2 strössel = 12 glassar

**Belöning:** en stjärna per runda där barnet hittade alla innan första "Klar"-trycket, och en bricka som fylls av de glassar barnet själv har byggt. Barnet kan berätta: "det blev sex glassar, för varje smak kan ha två strutar".

**Vad barnet lär:** systematiskt prövande (varje med varje), multiplikativt tänkande i konkret form, och att avgöra när en mängd är fullständig – själva kärnan i enkel kombinatorik.

**Lgr22, matematik åk 4–6:** "Enkel kombinatorik i konkreta situationer." (MA.4-6.4.2)

**Varför iPad:** två tryck per glass, 62–74 px träffytor, allt ryms på en skärm i både liggande och stående, ingen scroll, ingen text barnet måste läsa för att komma vidare.

**Röst:** mp3 med rösten omni (Shipholm), 25 repliker, attribution visas på startskärmen. Ingen talsyntes i koden.

**Fakta:** alla kombinationer räknas ur rundans egna listor i `public/data.js`; `verify.cjs` kontrollerar antal, unika nycklar och att varje replik har en mp3.
