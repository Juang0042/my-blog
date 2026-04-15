#!/bin/bash

COUNTER_FILE="$(dirname "$0")/../prompt_counter.txt"

if [ -f "$COUNTER_FILE" ]; then
  count=$(cat "$COUNTER_FILE")
  count=$((count + 1))
else
  count=1
fi

echo "$count" > "$COUNTER_FILE"
