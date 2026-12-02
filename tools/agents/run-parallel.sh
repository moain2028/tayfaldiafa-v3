#!/usr/bin/env bash
# Run sub-agents in parallel via the Genspark LLM proxy (opencode).
# Usage: tools/agents/run-parallel.sh <model> <task-file-1> [task-file-2 ...]
#   Each task file = a full prompt. Each agent runs in its own workdir: tools/agents/runs/<name>/
#   Models: claude-opus-5 | claude-sonnet-5-5 | claude-haiku-5-5 | gpt-6.1-sol | gpt-6-luna | deep-seek-v4.1-flash
# Limit: 2 CPU / 8GB RAM -> keep <= 4 agents at once (3 measured: ~1.4GB extra RAM).
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"; source "$DIR/env.sh"
MODEL="$1"; shift
[ $# -gt 4 ] && { echo "Max 4 parallel agents on this sandbox"; exit 1; }
for task in "$@"; do
  name=$(basename "$task" .md); wd="$DIR/runs/$name"; mkdir -p "$wd"
  ( cd "$wd" && timeout 1200 opencode run -m "gsproxy/$MODEL" "$(cat "$task")" > log.txt 2>&1
    echo "[$name] exit=$?" ) &
done
wait; echo "All agents finished. Logs: $DIR/runs/*/log.txt"
