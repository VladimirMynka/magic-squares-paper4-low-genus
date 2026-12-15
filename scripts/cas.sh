#!/bin/bash
set -eu
cd "$(dirname "$0")"
s=$PWD
out=$PWD/../evidence
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
exec </dev/null
Singular -q "$s/contact.sing" > "$out/contact.txt" 2>&1
gp -fq "$s/gen.gp" > "$out/proof.sing" 2> "$out/gen.err"
Singular -q "$out/proof.sing" > "$out/proof.txt" 2>&1
node "$s/replay.js" > "$out/replay.sing"
Singular -q "$out/replay.sing" > rats 2>&1
cp rats "$out/rats"
for mode in check four; do
 node "$s/replay.js" "$mode" > "$out/$mode.gp"
 gp -fq "$out/$mode.gp" > "$out/$mode.txt" 2>&1
done
for mode in symbolic search points; do
 gp -fq "$s/$mode.gp" > "$out/$mode.txt" 2>&1
done
