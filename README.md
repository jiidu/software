# jiidusoft

Free open source software by JP Hakoluoto (Jiidu), a game and software developer who values Linux, the open source world and the games of the 90s.

👉 **[Open the page](https://jiidu.github.io/software/)**

## Software

| Program                                        | Description                                                                  | Source                                                |
| ---------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| [gitree](https://jiidu.github.io/gitree/)      | Draws the history of a git repository as a growing tree                      | [jiidu/gitree](https://github.com/jiidu/gitree)       |
| [Lyrebird](https://jiidu.github.io/lyrebird/)  | Procedural music generator and Web Audio engine for games                    | [jiidu/lyrebird](https://github.com/jiidu/lyrebird)   |
| [LibreWild](https://librewild.org)             | Nature quiz with real photos and recordings                                  | [jiidu/librewild](https://github.com/jiidu/librewild) |
| [Teksti-TV](https://jiidu.github.io/tekstitv/) | News, sports and weather from Finland as a light teletext for feature phones | [jiidu/tekstitv](https://github.com/jiidu/tekstitv)   |

Teksti-TV is free for noncommercial use only ([PolyForm Noncommercial](https://github.com/jiidu/tekstitv/blob/main/LICENSE)), because its news and weather sources restrict commercial use.

The `games` folder on the desktop leads to [the games page](https://jiidu.github.io/games/).

## About this repository

This repository holds the page that lists the software. It is a static page with no build step: open `index.html` in a browser to see it. The desktop is the same as in [jiidu/games](https://github.com/jiidu/games), with a violet wallpaper.

- `css/style.css`: the look of the desktop and the windows
- `js/wallpaper.js`: the moving wallpaper and its colours
- `js/desktop.js`: windows, taskbar, start menu and clock
- `js/penguin.js`: the penguin that walks on the windows

To add a program, copy one `<article>` block in `index.html`, edit it, and put a 16:10 screenshot in `img/`. Add its desktop icon and menu item, the structured data and the descriptions in `<head>` too, and update the date in `sitemap.xml`.
