# Personal Portfolio and Color Recall

[Open the portfolio](https://void436.github.io/personal-portfolio/) · [Play Color Recall](https://void436.github.io/personal-portfolio/game.html) · [Browse the assignments](https://void436.github.io/personal-portfolio/projects.html)

This Mobile Web Programming portfolio brings together nine class assignments and a memory game. The six pages use HTML5, CSS and JavaScript. The site runs in the browser and is published on GitHub Pages by [Void436](https://github.com/Void436).

## Explore the site

- **Home and About** show a time-based greeting, links to skill categories and an expandable list of course topics.
- **Skills** includes 18 examples. Select a skill to see how it works.
- **Projects** lets you search by title and filter by technology. Each assignment links to a working example and its source files.
- **Contact** checks the four fields in your browser. The form is a validation demo and does not send email.

## Play Color Recall

1. Select **Start game** and watch the pads flash. Wait for **Your turn**.
2. Repeat the sequence by tapping the pads or pressing the number keys. Use **1** for the red circle, **2** for the green triangle, **3** for the blue diamond and **4** for the yellow square.
3. Each completed round earns one point. The next round keeps the previous pattern and adds one step. A wrong choice ends the game. Complete five rounds to win.

**Restart** starts a new pattern during a game. **Play again** starts a fresh game after a win or loss. The best score lasts until the page reloads.

## Run locally

Clone the repository or download and extract the ZIP from GitHub. Open `index.html` in a browser. To test media and captions over HTTP, run the following command from the project folder with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/) and press Ctrl+C in the terminal when finished. The six main pages are in the root folder. Styles are in `css/`, scripts in `js/`, preview images in `images/projects/` and the course exercises in `projects/`.

## Browser checks

Tested in Microsoft Edge on December 17, 2026.

| Page | What to try | Result |
| --- | --- | --- |
| Home | Open the site, expand Browse by topic and follow each link. | The greeting reflects the time of day and each link opens the matching skills section. |
| About | Open and close Course topics. | The list appears and hides again. |
| Skills | Open each of the 18 skill cards, then press Enter to close it. | Each card shows its own example. |
| Projects | Search for Canada with JavaScript selected, then clear both controls. | The empty result message appears, then all projects return. All nine assignment pages and screenshots loaded. |
| Game | Restart during a flash, finish five rounds, then play again and choose a wrong pad. | A win earns five points. A wrong choice ends the game. The best score stays until the page reloads. |
| Contact | Try empty fields, spaces, an invalid email and a valid form. | Errors appear beside the fields. Valid input shows a confirmation without sending any data. |

All six pages fit without horizontal scrolling at widths of 320, 768 and 1280 pixels.
