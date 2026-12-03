# Other messages

Messages that are not tied to one place on the page.

Left here: 1 to write, 0 to check again, 0 notes, 0 to put on the page. Done: 3.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T0801
- what: message · resizeSide · Built by the page while it runs, so it only shows in some situations.
- now: Wait for the solver to finish (or cancel it) first
- new: =

### T1281
- what: message · showFileSolution · Built by the page while it runs, so it only shows in some situations.
- now: (the puzzle has been modified since)
- new: 

### T1203
- what: message · FAST_SETUP_BAT · Built by the page while it runs, so it only shows in some situations.
- now: @echo off rem Makes the folder "Glimmith puzzles" here, with links to the Glimmith puzzles you downloaded and the ones you made. mkdir "%~dp0Glimmith puzzles" mklink /J "%~dp0Glimmith puzzles\downloaded" "C:\Program Files (x86)\Steam\steamapps\workshop\content\4160210" mklink /J "%~dp0Glimmith puzzles\made" "%LOCALAPPDATA%\Geri\Saved\workshop"
- new: [I assume this is the setup file, already told you to reduce it before]

### T1208
- what: message · FAST_SETUP_SH · Built by the page while it runs, so it only shows in some situations.
- now: #!/bin/sh # Makes the folder "Glimmith puzzles" here, with links to the Glimmith puzzles you downloaded and the ones you made. S="$HOME/.local/share/Steam/steamapps" mkdir -p "Glimmith puzzles" ln -s "$S/workshop/content/4160210" "Glimmith puzzles/downloaded" ln -s "$S/compatdata/4160210/pfx/drive_c/users/steamuser/AppData/Local/Geri/Saved/workshop" "Glimmith puzzles/made"
- new: [I assume this is the setup file, already told you to reduce it before]
