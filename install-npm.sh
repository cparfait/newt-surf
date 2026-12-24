#!/usr/bin/env bash
# Installe ou met à jour le jeu derrière Nginx Proxy Manager. Usage : sudo bash install-npm.sh [domaine]
set -euo pipefail
DOMAIN="${1:-newt.cparfait.ovh}"
SRC="$(cd "$(dirname "$0")" && pwd)"
say() { printf '\n\033[1;33m%s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m%s\033[0m\n' "$*" >&2; exit 1; }
[[ "$DOMAIN" =~ ^[a-zA-Z0-9.-]+$ ]] || die "Nom de domaine invalide : $DOMAIN"
command -v docker >/dev/null || die "Docker est introuvable. Sans Docker, utilise plutôt install.sh."
docker info >/dev/null 2>&1 || die "Docker ne répond pas. Relance avec sudo."

# le conteneur Nginx Proxy Manager (nom donné dans NPM=... sinon détecté par son image)
NPM="${NPM:-$(docker ps --format '{{.Names}} {{.Image}}' | awk '$2 ~ /nginx-proxy-manager/ {print $1; exit}')}"
[ -n "$NPM" ] || die "Je ne trouve pas le conteneur Nginx Proxy Manager. Donne son nom : sudo NPM=nom bash install-npm.sh"
say "Nginx Proxy Manager trouvé : $NPM"
NET="${NET:-$(docker inspect -f '{{range $k, $v := .NetworkSettings.Networks}}{{println $k}}{{end}}' "$NPM" | awk 'NF && $1!="bridge" && $1!="host" && $1!="none" {print; exit}')}"
MODE="$(docker inspect -f '{{.HostConfig.NetworkMode}}' "$NPM")"
CIBLE=newt-surf; PUBLIE=()
if [ "$MODE" = host ]; then NET=bridge; CIBLE=127.0.0.1; PUBLIE=(-p 127.0.0.1:8095:8095)
elif [ -z "$NET" ]; then
  die "$NPM n'est que sur le réseau par défaut de Docker, où les noms ne marchent pas. Crée un réseau commun, puis relance :
  sudo docker network create web
  sudo docker network connect web $NPM"
fi

say "Construction du jeu"
docker build -q -t newt-surf "$SRC" >/dev/null
docker volume create newt-data >/dev/null
OLD=""
if docker container inspect newt-surf >/dev/null 2>&1; then OLD=newt-surf-avant; docker rm -f "$OLD" >/dev/null 2>&1 || true; docker stop newt-surf >/dev/null; docker rename newt-surf "$OLD"; fi
retour() { docker rm -f newt-surf >/dev/null 2>&1 || true; if [ -n "$OLD" ]; then docker rename "$OLD" newt-surf; docker start newt-surf >/dev/null; say "Ancienne version remise en route."; fi; die "$1"; }
docker run -d --name newt-surf --label "newt.version=${VERSION:-manuel}" --restart unless-stopped --network "$NET" ${PUBLIE[@]+"${PUBLIE[@]}"} \
  --memory 300m --cap-drop ALL --security-opt no-new-privileges -v newt-data:/data newt-surf >/dev/null || retour "Docker n'a pas pu lancer le jeu."
OK=""
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if timeout 5 docker exec newt-surf wget -qO- http://127.0.0.1:8095/health >/dev/null 2>&1; then OK=1; break; fi; sleep 1
done
[ -n "$OK" ] || { docker logs --tail 20 newt-surf >&2 || true; retour "Le jeu ne démarre pas (messages ci-dessus)."; }
[ -z "$OLD" ] || docker rm "$OLD" >/dev/null
if timeout 15 docker exec "$NPM" sh -c "curl -fsS -m 5 http://$CIBLE:8095/health" >/dev/null 2>&1; then say "Le jeu tourne, et Nginx Proxy Manager le voit bien."
else say "Le jeu tourne, mais je n'ai pas pu vérifier depuis $NPM. Essaie quand même l'étape suivante."; fi

ADM="$(docker port "$NPM" 81/tcp 2>/dev/null | head -n1 | sed 's/.*://')" || true; ADM="${ADM:-81}"
cat <<TXT

Dans Nginx Proxy Manager : Hosts > Proxy Hosts > Add Proxy Host

  Domain Names ............ $DOMAIN
  Scheme .................. http
  Forward Hostname / IP ... $CIBLE
  Forward Port ............ 8095
  Websockets Support ...... ACTIVÉ (sinon la manette ne marche pas)
  Cache Assets ............ désactivé
  Onglet SSL .............. Request a new SSL Certificate + Force SSL

L'interface de Nginx Proxy Manager est sur le port $ADM de ce serveur.
Ensuite : https://$DOMAIN   (télé : https://$DOMAIN/tv)
TXT
