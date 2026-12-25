#!/bin/bash
# run.sh PYTHON OUT PX SPP [ids...] : renders on every core
cd "$(dirname "$0")"; P=$1; O=$2; export PX=$3 SPP=$4 OMP_NUM_THREADS=1; shift 4; ids=("$@"); [ $# = 0 ] && ids=($(grep -oP "^@tower\('\K[^']+" towers.py)); n=$(nproc)
for ((k=0;k<n;k++)); do l=(); for ((i=k;i<${#ids[@]};i+=n)); do l+=("${ids[i]}"); done; [ ${#l[@]} -gt 0 ] && "$P" towers.py "$O" "${l[@]}" > "$O.$k.log" 2>&1 & done; wait; grep -hE "Error" "$O".*.log | head -5
