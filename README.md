<div align="center">

<img src="assets/tez-logo-hd-v2-cut.webp" alt="TEZ logo" width="260">

# TEZ

**A CTF team from Tunisia.**

First at UniversityAlone, ZeroTrace 2.0 and Rage Against the Flag.

[tezcage.me](https://tezcage.me)

</div>

---

## The crew

| Handle | Lanes |
|:--|:--|
| **sahsouha** | Team lead · OSINT, forensics |
| **G4M30Ver** | Cryptography |
| **H0K0M4** | Reverse engineering |
| **perfectjo** | Forensics, Wireshark |

Extras: **Bl1nta** (forensics, web exploitation), **rdy2hck**, **r3d33m3r**.

## Results

| | Event | Host |
|:-:|:--|:--|
| 1st | UniversityAlone CTF | ENET'Com Sfax |
| 1st | ZeroTrace 2.0 CTF | ENIS, October 2026 |
| 1st | Rage Against the Flag (11,937 pts) | Securinets MSE × OSSEC ENSI, April 2026 |
| 2nd | CyberQuest: Ramadan Nights | ENET'Com Sfax, February 2026 |
| 5th | Click2Trace CTF | Online |
| 8th | CTF in Sousse | Sousse |

## The site

A single static page built like a Persona 5 pause menu, printed in one green ink.
No framework and no build step: `index.html`, one stylesheet and one script.

- **Trophies**: the results above as a ladder.
- **Crew**: a party screen that stages one player at a time.
- **Contact**: how to reach the team lead.
- **Console**: press <kbd>`</kbd> anywhere. Try `help`, `cd crew`, `lanes`.

There are a few flags hidden in it.

```
index.html
css/style.css        colours and fonts are tokens at the top of :root
js/app.js            crew, lanes, trophies and contact data at the top
js/props.js          the big 3D piece behind each sub screen (three.js from jsDelivr)
assets/
  tez-logo-hd-v2-cut.webp   hero logo
  slash-bg.webp             texture inside the black slash
  ink/                      lane icons
  crew/                     player photos (see below)
  songs/                    favourite-song clips, <handle>.mp3
```

### Editing

Everything you would change lives in the data block at the top of `js/app.js`:
`CREW`, `LANES`, `TROPHIES` and `CHANNELS`. A new result is one more line in `TROPHIES`.

**Player photos:** add `assets/crew/<handle>.jpg` using the exact handle
(`sahsouha.jpg`, `G4M30Ver.jpg`, …). Portrait or square works. Until a photo exists,
the player shows a large initial.

**Favourite song and socials:** give a member `song: { title, artist }` and drop a
~30 s clip at `assets/songs/<handle>.mp3`. Add `links: [{ kind, label, href }]` for
socials; `kind` is the label on the chip (Site, GitHub, LinkedIn, Facebook, …).
Members without either just don't show them.

### Running it locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

### Deploying

Hosted on Vercel (project `tez`). Push to `main` and Vercel deploys it.
Files listed in `.vercelignore` never upload.

<div align="center"><sub>TEZ · Tunisia</sub></div>
