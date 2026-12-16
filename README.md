# Printable Party Games


**[Play free party games online at PartyGame.cc →](https://partygame.cc/)**


300 English cards for six games, plus a blank sheet for your own ideas. Made by [PartyGame.cc](https://partygame.cc/).

**[Download A4](downloads/a4/all.pdf) · [Download US Letter](downloads/letter/all.pdf)**

Print the full set on 25 sheets or pick a game below. Each sheet has 12 black-and-white cards. Use single-sided printing at actual size, cut along the dotted lines and shuffle.

| Game | Cards | A4 | US Letter |
|---|---:|---|---|
| Charades | 60 | [PDF](downloads/a4/charades.pdf) | [PDF](downloads/letter/charades.pdf) |
| Kids’ Charades | 60 | [PDF](downloads/a4/kids-charades.pdf) | [PDF](downloads/letter/kids-charades.pdf) |
| Draw & Guess | 60 | [PDF](downloads/a4/drawing.pdf) | [PDF](downloads/letter/drawing.pdf) |
| Would You Rather | 48 | [PDF](downloads/a4/would-you-rather.pdf) | [PDF](downloads/letter/would-you-rather.pdf) |
| Most Likely To | 36 | [PDF](downloads/a4/most-likely-to.pdf) | [PDF](downloads/letter/most-likely-to.pdf) |
| Never Have I Ever | 36 | [PDF](downloads/a4/never-have-i-ever.pdf) | [PDF](downloads/letter/never-have-i-ever.pdf) |
| Blank sheet | 12 | [PDF](downloads/a4/blank.pdf) | [PDF](downloads/letter/blank.pdf) |

## Play offline

Download and extract the project folder. Open index.html in your browser. Pick a game for rules and card previews. Select the paper size before downloading or printing. The online games require an internet connection.

## Use the prompts

Get all 300 cards in [CSV](downloads/data/all.csv), [JSON](downloads/data/all.json) or [plain text](downloads/data/all.txt). Each deck also has separate files in downloads/data. Would You Rather uses two options per card. Other games use one text field.

## Rebuild

The included pages and PDFs are ready to use. For development, install Node.js 22 or newer and Google Chrome. From the project root run

```sh
npm install
npm run build
npm test
```

The build uses Playwright with local Chrome. Set CHROME_CHANNEL=chromium to use a Playwright Chromium installation. Edit cards/en, assets or scripts/build.js and rebuild. Generated HTML and downloads will be replaced. No access to the main website repository is required.

## License

Code is available under the [MIT License](LICENSE). Card content and printable layouts are available under [CC BY 4.0](CONTENT-LICENSE.md). Party Game brand marks are excluded.
