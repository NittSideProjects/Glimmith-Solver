# Other messages

Messages that are not tied to one place on the page.

Left here: 2 to write, 0 to check again, 0 notes, 0 to put on the page. Done: 0.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T1203
- what: message · FAST_SETUP_BAT · Built by the page while it runs, so it only shows in some situations.
- now: @echo off rem Glimmith solver: one-click import setup (Windows). rem Makes the folder "Glimmith puzzles" next to this file, with two links (junctions) to the game's puzzle folders: rem downloaded = the puzzles you downloaded from the Steam workshop, made = the puzzles you made. rem Nothing is copied or moved. Deleting "Glimmith puzzles" deletes only the links. No administrator rights needed. setlocal set "DEST=%~dp0Glimmith puzzles" set "STEAM=C:\Program Files (x86)\Steam\steamapps\workshop\content\4160210" set "OWN=%LOCALAPPDATA%\Geri\Saved\workshop" if not exist "%DEST%" mkdir "%DEST%" if exist "%STEAM%" if not exist "%DEST%\downloaded" mklink /J "%DEST%\downloaded" "%STEAM%" if not exist "%STEAM%" echo Not found: the workshop folder "%STEAM%". If Steam is somewhere else, change the STEAM line in this file. if exist "%OWN%" if not exist "%DEST%\made" mklink /J "%DEST%\made" "%OWN%" if not exist "%OWN%" echo Not found: your own puzzles folder "%OWN%". echo. echo Done. In the Glimmith solver, choose this folder once: "%DEST%" pause
- new: 

### T1208
- what: message · FAST_SETUP_SH · Built by the page while it runs, so it only shows in some situations.
- now: #!/bin/sh # Glimmith solver: one-click import setup (Linux). # Makes the folder "Glimmith puzzles" next to this file, with two links (symbolic links) to the game's puzzle folders: # downloaded = the puzzles you downloaded from the Steam workshop, made = the puzzles you made. # Nothing is copied or moved. Deleting "Glimmith puzzles" deletes only the links. Run it with: sh glimmith-setup.sh # If Steam is somewhere else, put its folder first in the STEAMS line. STEAMS="$HOME/.local/share/Steam $HOME/.steam/steam $HOME/.var/app/com.valvesoftware.Steam/.local/share/Steam" APP=4160210 DEST="$(cd "$(dirname "$0")" && pwd)/Glimmith puzzles" mkdir -p "$DEST" link(){ # name, list of places: the first that exists name="$1"; shift if [ -e "$DEST/$name" ]; then echo "Already there: $DEST/$name"; return; fi for p in "$@"; do if [ -d "$p" ]; then ln -s "$p" "$DEST/$name" && echo "Linked $name -> $p"; return; fi; done echo "Not found: the $name puzzles (looked in: $*)" } W=""; O="" for s in $STEAMS; do W="$W $s/steamapps/workshop/content/$APP" O="$O $s/steamapps/compatdata/$APP/pfx/drive_c/users/steamuser/AppData/Local/Geri/Saved/workshop" done link downloaded $W link made $O echo echo "Done. In the Glimmith solver, choose this folder once: $DEST"
- new: 
