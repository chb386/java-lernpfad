#!/usr/bin/env bash
# Legt ein neues GitHub-Repo im PRIVATEN Account an und pusht diesen Ordner.
# Nutzung: ./publish.sh <commit-email> [repo-name] [private|public]
set -euo pipefail

EMAIL="${1:?Bitte Commit-E-Mail angeben, z. B. ./publish.sh ich@example.com}"
REPO="${2:-java-lernpfad}"
VISIBILITY="${3:-private}"
GH="${GH:-$HOME/.local/bin/gh}"
# Eigenes Config-Verzeichnis, damit ein evtl. SBB-Login von gh unberührt bleibt
export GH_CONFIG_DIR="$HOME/.config/gh-private"

cd "$(dirname "$0")"

if ! "$GH" auth status --hostname github.com >/dev/null 2>&1; then
  echo ">> Login mit deinem PRIVATEN GitHub-Account (Code im Browser eingeben):"
  "$GH" auth login --hostname github.com --git-protocol https --web --scopes repo
fi
USER_LOGIN="$("$GH" api user --jq .login)"
echo ">> Angemeldet als: $USER_LOGIN"

# Identität nur für dieses Repo (globale SBB-Config bleibt unverändert)
git config user.email "$EMAIL"
git config user.name "$(git config user.name || echo "$USER_LOGIN")"
# Credentials für github.com nur in diesem Repo über das private gh-Login
git config credential.https://github.com.helper ""
git config --add credential.https://github.com.helper "!GH_CONFIG_DIR=$GH_CONFIG_DIR $GH auth git-credential"

if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git add -A
  git commit -m "Initial commit: Java-Lernpfad (Java 25+, Jakarta EE 11, Spring Boot 4)"
else
  # Autor des vorbereiteten Commits auf die private E-Mail setzen
  git commit --amend --no-edit --reset-author >/dev/null
fi

"$GH" repo create "$USER_LOGIN/$REPO" "--$VISIBILITY" \
  --description "Interaktiver Lernpfad: Java 8/EE → Java 25+, Jakarta EE 11, Hibernate 7 & Spring Boot 4" \
  --source . --remote origin --push

echo ">> Fertig: https://github.com/$USER_LOGIN/$REPO"
