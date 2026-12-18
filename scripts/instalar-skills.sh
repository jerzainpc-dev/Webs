#!/bin/sh
# Instala (o actualiza) las skills de diseño externas en .claude/skills.
# Uso: sh scripts/instalar-skills.sh
set -eu
ROOT=$(cd "$(dirname "$0")/.." && pwd)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
git clone -q --depth 1 https://github.com/pbakaus/impeccable.git
git clone -q --depth 1 https://github.com/Nutlope/hallmark.git
git clone -q --depth 1 https://github.com/Leonxlnx/taste-skill.git
S="$ROOT/.claude/skills"; A="$ROOT/.claude/agents"
mkdir -p "$S" "$A"
rm -rf "$S/impeccable" "$S/hallmark" "$S/taste-skill" "$S/taste-copywriting"
cp -R impeccable/.claude/skills/impeccable "$S/"
cp impeccable/.claude/agents/impeccable-*.md "$A/"
cp -R hallmark/skills/hallmark "$S/"
cp -R taste-skill/skills/taste-skill taste-skill/skills/taste-copywriting "$S/"
echo "Listo: impeccable, hallmark, taste-skill, taste-copywriting en $S"
