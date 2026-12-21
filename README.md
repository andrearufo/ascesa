<div align="center">

# 🔥 Ascesa — from stone to the stars

**Lead a tribe from the Stone Age to a Dyson sphere.**
A free civilization clicker/idle game that runs in your browser, on desktop and phone: no install, no account, no ads.

### [▶ Play now](https://andrearufo.github.io/ascesa/)

In English, Italian, Korean, Spanish, Portuguese and Japanese (한국어 · Español · Português · 日本語): it follows your browser's language, switch with 🌐.

![Ascesa: a prehistoric camp and a hyper-tech city](assets/og.png)

![Vanilla JS](https://img.shields.io/badge/vanilla-JS-f7df1e) ![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen) ![No build step](https://img.shields.io/badge/build-none-blue) ![English · Italiano · 한국어 · Español · Português · 日本語](https://img.shields.io/badge/lang-EN%20%C2%B7%20IT%20%C2%B7%20KO%20%C2%B7%20ES%20%C2%B7%20PT%20%C2%B7%20JA-orange) [![MIT License](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

</div>

## Why you'll lose an evening to it

- **8 eras, 102 technologies, 62 buildings, 14 jobs.** Hunters and sages become farmers, workers, scientists, AI technicians and quantum engineers.
- **8 irreversible choices** shape your run: tribe, government, economy, labor, energy, ideology, your stance on AI, and your destiny.
- **Civilizations can fall.** Famine, revolts, raids, the Black Death, the Great War, the missile crisis, climate collapse, a rogue AI and an incoming asteroid can each end your game.
- **Three ways to win:** build a *Dyson sphere*, launch a *Star Ark*, or upload everyone in a *Digital Ascension*.
- **33 random events**, 9 of them with tough choices: refugees at the gates, heresy, general strikes, an AI breakthrough you may not be ready for…
- **A living scene:** the landscape grows from tents and campfires to arcologies and spaceports, with day and night, smog, snow and blackouts.
- **Every run is different:** pick one of three random civilization traits at the start, spend legacy points on permanent perks or keep them for a production bonus, and take on optional challenges for more points.
- **Friendly to idle play:** research unlocks auto-gathering and lets you pin a job for idle people, lucky finds appear in the scene for a free bonus, and after a defeat you can restart from the beginning of the current era.
- **Long-term progression:** 29 achievements, 3 difficulty levels and up to 8 hours of offline progress.

![Late game: hyper-tech era](assets/screenshot.png)

## How to play

1. **Click** (or press `Space`, or the resource's letter) to gather. Holding a key doesn't count: every press is a click.
2. **Assign jobs** to your people. Keep food positive, or they starve.
3. **Build** housing, storage, workshops, power plants and labs. Storage caps limit what you can afford, so plan ahead.
4. **Research** technologies. Each one takes time, and you can queue several (paid up front).
5. **Survive.** Watch stability, defense, pollution and AI risk, and pay off timed crises before they hit.
6. **Win** by completing one of the three megaprojects of the last era.

Your game saves automatically in the browser. Use 📤 Export to move it to another device.

## Under the hood

Under 2,500 lines of plain JavaScript modules. No framework, no bundler, no npm packages.

```
index.html, style.css
js/data.js     game data: resources, jobs, buildings, technologies, achievements
js/engine.js   DOM-free engine: economy, population, stability, saving
js/events.js   events, raids, crises, endings
js/scene.js    animated canvas scene
js/ui.js       interface
js/i18n.js     t`text` translates the Italian source text through js/en.js or js/ko.js
test/sim.js    data checks + a greedy bot that plays whole games to test the balance
test/i18n.js   makes sure every text has an English translation (node test/i18n.js ko|es|pt|ja for the others)
```

The engine never touches the DOM, so a bot can play thousands of simulated hours in node to check the balance:

```bash
node test/sim.js 4 normal
```

On Normal the bot wins in about 5–9 hours of game time.

To run it locally, serve the folder with any static server, for example `python3 -m http.server`, and open it in a browser.

The page makes no requests to other sites: fonts are served from `assets/fonts`. Every commit that touches JS or CSS bumps the `?v=` version in `index.html`, so browsers never mix old and new files after a deploy. Enable the hook once after cloning:

```bash
git config core.hooksPath .githooks
```

## Feedback

Found a bug, a broken strategy or a balance issue? [Open an issue](https://github.com/andrearufo/ascesa/issues), ideally with your save code from 📤 Export.
If you enjoyed it, a ⭐ helps other people find the game.

## License

[MIT](LICENSE): play it, fork it, mod it. Fonts: [Cinzel](https://github.com/NDISCOVER/Cinzel) and [Inter](https://github.com/rsms/inter), under the SIL Open Font License (`assets/fonts`).

Made by [Andrea Rufo](https://rufo.dev) · [GitHub](https://github.com/andrearufo). Korean translation by [sigco3111](https://github.com/sigco3111).

---

<details>
<summary>🇮🇹 In italiano</summary>

**Ascesa** è un gioco di civiltà clicker/idle, gratuito, che gira nel browser: guidi una tribù dalla preistoria fino a un futuro iper-tecnologico.
La lingua segue quella del browser e si cambia con il pulsante 🌐 in alto.

- **Clicca** (o premi `Spazio`, o `C` cibo, `L` legno, `P` pietra, `M` metallo, `O` oro, `K` conoscenza) per raccogliere.
- **Assegna i lavori**, **costruisci**, **ricerca** oltre 100 tecnologie in 8 ere, con 8 scelte esclusive.
- **Sopravvivi** a carestie, rivolte, razzie, epidemie, guerre, inquinamento, IA ribelli e asteroidi.
- **Vinci** completando la Sfera di Dyson, l'Arca Stellare o l'Ascensione Digitale.

**Gioca:** https://andrearufo.github.io/ascesa/

</details>
