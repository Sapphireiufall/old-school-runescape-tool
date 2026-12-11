#!/bin/sh
set -eu
test -s presets.txt
grep -q . presets.txt
# bhrh-9b6a
