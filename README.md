# Kombinatoriken – gör en glass av varje sort

Kombinatoriken – gör en glass av varje sort is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://kombinatoriken.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/kombinatoriken

> Gör en glass av varje sort: hitta alla kombinationer av smaker och strutar – och vet när inget återstår.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Gör en glass av varje sort: hitta alla kombinationer av smaker och strutar – och vet när inget återstår.

![Kombinatoriken – gör en glass av varje sort](public/kort.png)

**Spela:** https://kombinatoriken.skolappar.org · **På Skolappar:** [skolappar.org/app/kombinatoriken](https://www.skolappar.org/app/kombinatoriken) · öppen källkod (MIT)

## Om appen

Kombinatoriken är ett matematikspel om kombinationer för åk 4–6. Barnet bygger glassar genom att trycka på en smak och sedan på en strut (på sista nivån också ett strössel). Varje ny kombination läggs på brickan, och en glass som redan finns sägs det högt att den redan är gjord. När barnet tror att alla finns trycker det på Klar – appen säger aldrig i förväg hur många det är.

Det är själva poängen: att systematiskt pröva varje med varje och att kunna avgöra när mängden är fullständig. Nivå 1 ger tre smaker och två strutar (sex glassar), nivå 2 fyra smaker (åtta) och nivå 3 tolv glassar när strösslet tillkommer. Varje nivå har fem rundor, och en stjärna delas ut när barnet hittade alla innan första Klar-trycket. Fel kostar inget – det finns alltid en ny chans.

Lgr22, matematik åk 4–6: enkel kombinatorik i konkreta situationer (MA.4-6.4.2).

Allt ryms på en skärm, iPad både liggande och stående, träffytor 62–74 px. Uppgiften läses upp med inspelad röst och står också som text, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn sparas.

## Läroplanen

Kombinatoriken följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 4–6 – Sannolikhet och statistik:** Enkel kombinatorik i konkreta situationer. (MA.4-6.4.2)

## Om Skolappar

Kombinatoriken är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kombinatoriken körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
