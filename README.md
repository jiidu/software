# jiidusoft

Free open source software by JP Hakoluoto (Jiidu), a game and software developer who values Linux, the open source world and the games of the 90s.

👉 **[Open the page](https://jiidu.github.io/software/)**

🎮 See also: **[jiidusoft games](https://jiidu.github.io/games/)** ([source](https://github.com/jiidu/games))

## Software

| Program                                        | Description                                                                  | Source                                                |
| ---------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| [gitree](https://jiidu.github.io/gitree/)      | Draws the history of a git repository as a growing tree                      | [jiidu/gitree](https://github.com/jiidu/gitree)       |
| [Lyrebird](https://jiidu.github.io/lyrebird/)  | Procedural music generator and Web Audio engine for games                    | [jiidu/lyrebird](https://github.com/jiidu/lyrebird)   |
| [LibreWild](https://librewild.org)             | Nature quiz with real photos and recordings                                  | [jiidu/librewild](https://github.com/jiidu/librewild) |
| [Teksti-TV](https://jiidu.github.io/tekstitv/) | News, sports and weather from Finland as a light teletext for feature phones | [jiidu/tekstitv](https://github.com/jiidu/tekstitv)   |

The MIT License of Teksti-TV covers only its code, not the news or their sources, which have [their own terms](https://github.com/jiidu/tekstitv#source-terms).

The `games` folder on the desktop leads to [the games page](https://jiidu.github.io/games/).

## About this repository

This repository holds the page that lists the software. It is a static page with no build step: open `index.html` in a browser to see it. The desktop is the same as in [jiidu/games](https://github.com/jiidu/games). `js/settings.js` and `js/wallpaper.js` are the same files there, so copy a change to both.

- `css/style.css`: the look of the desktop and the windows
- `js/settings.js`: the dark and light theme, and remembering the choices
- `js/wallpaper.js`: the moving wallpapers
- `js/desktop.js`: windows, taskbar, start menu and clock
- `js/penguin.js`: the penguin that walks on the windows

To add a program, copy one `<article>` block in `index.html`, edit it, and put a 16:10 screenshot in `img/`. Add its menu item, the structured data and the descriptions in `<head>` too, and update the date in `sitemap.xml`.

## Contributing

Ideas, code and media are all welcome! I make my projects in the hope that others will enjoy them and find them useful too, so feel free to join in. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

## License

Copyright (C) 2026 JP Hakoluoto. The code of this page is free software, released under the [GNU General Public License version 3](LICENSE) or any later version.

The screenshots in `img/` show the listed programs and follow the licenses of those programs.
