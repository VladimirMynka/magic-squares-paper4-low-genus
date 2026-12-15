#!/bin/bash
set -eu
cd "$(dirname "$0")"
out=$PWD/../evidence
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
case $1 in
cpp)
 for src in gg wh qt bridge triples; do
   opts=()
   case $src in bridge|triples) opts=(-fsanitize=undefined -fno-sanitize-recover);; esac
   g++ -O3 -std=c++17 "${opts[@]}" "$src.cpp" -o "$tmp/$src"
   case $src in
    gg) for i in 0 1 2 3; do "$tmp/gg" 4 "$i" > "$out/gg$i.txt" 2>&1; done;;
    wh) for q in 5 25; do "$tmp/wh" "$q" > "$out/wh$q.txt" 2>&1; done;;
    *) "$tmp/$src" > "$out/$src.txt" 2>&1;;
   esac
 done;;
js)
 for src in seven signs residues quartic line2 three; do node "$src.js" > "$out/$src.txt" 2>&1; done
 node ell.js < keys > "$out/ell.txt" 2>&1
 for d in 4 5; do node two.js "$d" > "$out/two$d.txt" 2>&1; done
 for d in 2 4 6 8 10; do
   for i in {0..12}; do
     node one.js "$d" "$i" > "$out/one-$d-$i.txt" 2>&1
     if [ "$d" = 2 ]; then break; fi
   done
 done;;
*) exit 2;;
esac
