# Other messages

Messages that are not tied to one place on the page.

Left here: 18 to write, 0 to check again, 0 notes, 0 to put on the page. Done: 0.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T1181
- what: message · FAMILY_NAMES › region · Built by the page while it runs, so it only shows in some situations.
- now: Closed-in area count
- new: 

### T1182
- what: message · FAMILY_NAMES › place · Built by the page while it runs, so it only shows in some situations.
- now: Placement
- new: 

### T1183
- what: message · FAMILY_NAMES › corner · Built by the page while it runs, so it only shows in some situations.
- now: Corner pattern
- new: 

### T1184
- what: message · SOURCE_NAMES › size · Built by the page while it runs, so it only shows in some situations.
- now: the sizes
- new: 

### T1185
- what: message · SOURCE_NAMES › minimum · Built by the page while it runs, so it only shows in some situations.
- now: the Minimum
- new: 

### T1186
- what: message · SOURCE_NAMES › roses · Built by the page while it runs, so it only shows in some situations.
- now: the roses
- new: 

### T1187
- what: message · SOURCE_NAMES › compasses · Built by the page while it runs, so it only shows in some situations.
- now: the compasses
- new: 

### T1188
- what: message · SOURCE_NAMES › bank · Built by the page while it runs, so it only shows in some situations.
- now: the shape bank
- new: 

### T1189
- what: message · SOURCE_NAMES › piece-count · Built by the page while it runs, so it only shows in some situations.
- now: the number of pieces
- new: 

### T1190
- what: message · SOURCE_NAMES › region-count · Built by the page while it runs, so it only shows in some situations.
- now: the rules of the area
- new: 

### T1191
- what: message · SOURCE_NAMES › area-numbers · Built by the page while it runs, so it only shows in some situations.
- now: the area numbers
- new: 

### T1192
- what: message · SOURCE_NAMES › polyomino · Built by the page while it runs, so it only shows in some situations.
- now: the polyomino
- new: 

### T1193
- what: message · SOURCE_NAMES › gemini · Built by the page while it runs, so it only shows in some situations.
- now: Gemini
- new: 

### T1194
- what: message · SOURCE_NAMES › mingle-area · Built by the page while it runs, so it only shows in some situations.
- now: Mingle Area
- new: 

### T1195
- what: message · SOURCE_NAMES › palisades · Built by the page while it runs, so it only shows in some situations.
- now: the palisades
- new: 

### T1196
- what: message · familyTitle · Built by the page while it runs, so it only shows in some situations.
- now: {1}, from {2}
- new: 

### T1203
- what: message · FAST_SETUP_BAT · Built by the page while it runs, so it only shows in some situations.
- now: @echo off rem Glimmith solver: one-click import setup (Windows). rem Makes the folder "Glimmith puzzles" next to this file, with two links (junctions) to the game's puzzle folders: rem downloaded = the puzzles you downloaded from the Steam workshop, made = the puzzles you made. rem Nothing is copied or moved. Deleting "Glimmith puzzles" deletes only the links. No administrator rights needed. setlocal set "DEST=%~dp0Glimmith puzzles" set "STEAM=C:\Program Files (x86)\Steam\steamapps\workshop\content\4160210" set "OWN=%LOCALAPPDATA%\Geri\Saved\workshop" if not exist "%DEST%" mkdir "%DEST%" if exist "%STEAM%" if not exist "%DEST%\downloaded" mklink /J "%DEST%\downloaded" "%STEAM%" if not exist "%STEAM%" echo Not found: the workshop folder "%STEAM%". If Steam is somewhere else, change the STEAM line in this file. if exist "%OWN%" if not exist "%DEST%\made" mklink /J "%DEST%\made" "%OWN%" if not exist "%OWN%" echo Not found: your own puzzles folder "%OWN%". echo. echo Done. In the Glimmith solver, choose this folder once: "%DEST%" pause
- new: 

### T1208
- what: message · FAST_SETUP_SH · Built by the page while it runs, so it only shows in some situations.
- now: #!/bin/sh # Glimmith solver: one-click import setup (Linux). # Makes the folder "Glimmith puzzles" next to this file, with two links (symbolic links) to the game's puzzle folders: # downloaded = the puzzles you downloaded from the Steam workshop, made = the puzzles you made. # Nothing is copied or moved. Deleting "Glimmith puzzles" deletes only the links. Run it with: sh glimmith-setup.sh # If Steam is somewhere else, put its folder first in the STEAMS line. STEAMS="$HOME/.local/share/Steam $HOME/.steam/steam $HOME/.var/app/com.valvesoftware.Steam/.local/share/Steam" APP=4160210 DEST="$(cd "$(dirname "$0")" && pwd)/Glimmith puzzles" mkdir -p "$DEST" link(){ # name, list of places: the first that exists name="$1"; shift if [ -e "$DEST/$name" ]; then echo "Already there: $DEST/$name"; return; fi for p in "$@"; do if [ -d "$p" ]; then ln -s "$p" "$DEST/$name" && echo "Linked $name -> $p"; return; fi; done echo "Not found: the $name puzzles (looked in: $*)" } W=""; O="" for s in $STEAMS; do W="$W $s/steamapps/workshop/content/$APP" O="$O $s/steamapps/compatdata/$APP/pfx/drive_c/users/steamuser/AppData/Local/Geri/Saved/workshop" done link downloaded $W link made $O echo echo "Done. In the Glimmith solver, choose this folder once: $DEST"
- new: 
