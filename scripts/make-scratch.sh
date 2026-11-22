#!/bin/sh
# Stop 7 of the tour. Run this in an ordinary Terminal, OUTSIDE Turbo, before you start.
# It makes a folder in your home with one file in it, so you have something to delete later.
set -e
DIR="$HOME/works-on-my-machine-scratch"
mkdir -p "$DIR"
echo "If you can read this after the tour's last stop, the rm -rf hit the copy." > "$DIR/still-here.txt"
echo "made $DIR"
