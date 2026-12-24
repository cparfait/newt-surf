#!/usr/bin/env bash
# Récupère la dernière version sur GitHub et réinstalle seulement si elle a changé.
#   sudo bash maj.sh          mise à jour tout de suite
#   sudo bash maj.sh --auto   vérifie ensuite toutes les 15 minutes (--stop pour arrêter)
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"; cd "$DIR"
[ "$(id -u)" = 0 ] || { echo "Lance ce script avec sudo." >&2; exit 1; }
QUI="$(stat -c %U "$DIR")"
g() { if [ "$QUI" = root ]; then git "$@"; else runuser -u "$QUI" -- git "$@"; fi; }
case "${1:-}" in
  --stop) systemctl disable --now newt-maj.timer; rm -f /etc/systemd/system/newt-maj.{timer,service}; systemctl daemon-reload; echo "Mises à jour automatiques arrêtées."; exit 0 ;;
  --auto)
    printf '[Unit]\nDescription=Mise à jour du jeu de Newt\nAfter=network-online.target docker.service\n\n[Service]\nType=oneshot\nExecStart=/bin/bash "%s/maj.sh"\n' "$DIR" > /etc/systemd/system/newt-maj.service
    printf '[Unit]\nDescription=Mise à jour du jeu de Newt\n\n[Timer]\nOnBootSec=3min\nOnUnitActiveSec=15min\nRandomizedDelaySec=60\n\n[Install]\nWantedBy=timers.target\n' > /etc/systemd/system/newt-maj.timer
    systemctl daemon-reload; systemctl enable --now newt-maj.timer; echo "Mises à jour automatiques activées." ;;
esac
g fetch -q origin main
NEW="$(g rev-parse origin/main)"; FAIT="$(docker container inspect -f '{{index .Config.Labels "newt.version"}}' newt-surf 2>/dev/null || true)"
if [ "$NEW" = "$FAIT" ]; then echo "Déjà à jour."; exit 0; fi
# une version qui n'a pas démarré n'est pas réessayée en boucle
if [ -z "${1:-}" ] && [ ! -t 1 ] && [ "$(cat /run/newt-echec 2>/dev/null || true)" = "$NEW" ]; then echo "Cette version avait échoué, j'attends la suivante."; exit 0; fi
g merge -q --ff-only origin/main
if VERSION="$NEW" bash install-npm.sh "${DOMAIN:-newt.cparfait.ovh}"; then rm -f /run/newt-echec; docker image prune -f --filter label=newt.jeu=1 >/dev/null; else echo "$NEW" > /run/newt-echec; exit 1; fi
