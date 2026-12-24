#!/usr/bin/env bash
# Installe ou met à jour Newt Surf. Usage : sudo bash install.sh [domaine]
set -euo pipefail
DOMAIN="${1:-newt.cparfait.ovh}"
PORT="${PORT:-8095}"
DIR=/opt/newt-surf
SRC="$(cd "$(dirname "$0")" && pwd)"
say() { printf '\n\033[1;33m%s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m%s\033[0m\n' "$*" >&2; exit 1; }

[ "$(id -u)" = 0 ] || die "Lance ce script avec sudo."
[[ "$DOMAIN" =~ ^[a-zA-Z0-9.-]+$ ]] || die "Nom de domaine invalide : $DOMAIN"
[[ "$PORT" =~ ^[0-9]+$ ]] || die "Port invalide : $PORT"
command -v apt-get >/dev/null || die "Ce script vise Debian ou Ubuntu. Sinon, utilise Docker (voir LISEZMOI.md)."
command -v systemctl >/dev/null || die "systemd est absent. Utilise Docker (voir LISEZMOI.md)."

listener() { ss -Hltnp "sport = :$1" 2>/dev/null | sed -n 's/.*users:(("\([^"]*\)".*/\1/p' | sort -u | head -n1; }

if ! systemctl is-active --quiet newt-surf && [ -n "$(ss -Hltn "sport = :$PORT")" ]; then
  die "Le port $PORT est déjà pris. Relance avec un autre : sudo PORT=8096 bash install.sh $DOMAIN"
fi

if ! command -v node >/dev/null; then say "Installation de Node.js"; apt-get update -q; apt-get install -y -q nodejs; fi
NODE="$(command -v node)"
[ "$("$NODE" -p 'process.versions.node.split(".")[0]')" -ge 12 ] || die "Node.js est trop ancien : il faut la version 12 ou plus récente."

say "Copie du jeu dans $DIR"
mkdir -p "$DIR"
if [ "$SRC" != "$DIR" ]; then
  rm -rf "$DIR/public" "$DIR/node_modules"
  cp -R "$SRC/server.js" "$SRC/package.json" "$SRC/public" "$SRC/node_modules" "$DIR/"
fi
chmod -R a+rX "$DIR"

cat > /etc/systemd/system/newt-surf.service <<UNIT
[Unit]
Description=Newt Surf
After=network.target

[Service]
ExecStart=$NODE $DIR/server.js
Environment=PORT=$PORT HOST=127.0.0.1 NODE_ENV=production
DynamicUser=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
StateDirectory=newt-surf
MemoryMax=300M
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable -q newt-surf
systemctl restart newt-surf
"$NODE" -e '
let n=0;(function t(){require("http").get("http://127.0.0.1:'"$PORT"'/health",r=>process.exit(r.statusCode===200?0:1)).on("error",()=>++n>20?process.exit(1):setTimeout(t,250))})()' \
  || die "Le jeu ne démarre pas. Regarde : journalctl -u newt-surf -n 50"
say "Le jeu tourne sur le port local $PORT"

dns_ok() {
  local want have
  want="$(getent ahostsv4 "$DOMAIN" | awk '{print $1; exit}')"
  [ -n "$want" ] || return 1
  have="$(ip -4 -o addr show scope global | awk '{print $4}' | cut -d/ -f1)"
  grep -qxF "$want" <<<"$have" && return 0
  echo "$DOMAIN pointe vers $want, adresses de ce serveur : $(tr '\n' ' ' <<<"$have")"
  return 0
}
https() { # $1 = nginx ou apache
  if ! dns_ok; then
    say "Le domaine $DOMAIN n'existe pas encore. Crée-le chez OVH (voir LISEZMOI.md), puis relance ce script pour activer le HTTPS."
    exit 0
  fi
  if ! command -v certbot >/dev/null || ! dpkg -s "python3-certbot-$1" >/dev/null 2>&1; then
    say "Installation de Certbot"; apt-get update -q; apt-get install -y -q certbot "python3-certbot-$1"
  fi
  say "Certificat HTTPS (Let's Encrypt te demandera un e-mail et ton accord)"
  certbot "--$1" -d "$DOMAIN" --redirect --keep-until-expiring
}

W80="$(listener 80)"; W443="$(listener 443)"; WHO="${W80:-$W443}"
case "$WHO" in
  ""|nginx)
    if ! command -v nginx >/dev/null; then say "Installation de nginx"; apt-get update -q; apt-get install -y -q nginx; fi
    CONF=/etc/nginx/conf.d/newt-surf.conf
    if [ -f "$CONF" ] && grep -q "server_name $DOMAIN;" "$CONF" && grep -q "127.0.0.1:$PORT;" "$CONF"; then
      say "La configuration nginx existe déjà, je la garde"
    else
      [ -f "$CONF" ] && cp "$CONF" "$CONF.bak"
      V6=""; [ -s /proc/net/if_inet6 ] && V6="    listen [::]:80;"$'\n'
      cat > "$CONF" <<NGINX
server {
    listen 80;
$V6    server_name $DOMAIN;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$remote_addr;
        proxy_set_header X-Forwarded-Host \$host;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 1h;
        proxy_buffering off;
    }
}
NGINX
    fi
    if ! nginx -t; then rm -f "$CONF"; [ -f "$CONF.bak" ] && mv "$CONF.bak" "$CONF"; die "nginx refuse la configuration : je l'ai retirée, rien n'a changé pour tes autres sites."; fi
    systemctl enable -q nginx; systemctl reload-or-restart nginx
    https nginx ;;
  apache2)
    a2enmod -q proxy proxy_http proxy_wstunnel rewrite headers
    CONF=/etc/apache2/sites-available/newt-surf.conf
    if [ ! -f "$CONF" ]; then
      cat > "$CONF" <<APACHE
<VirtualHost *:80>
    ServerName $DOMAIN
    ProxyPreserveHost On
    ProxyPass /ws ws://127.0.0.1:$PORT/ws
    ProxyPass / http://127.0.0.1:$PORT/
    ProxyPassReverse / http://127.0.0.1:$PORT/
</VirtualHost>
APACHE
    fi
    a2ensite -q newt-surf
    if ! apache2ctl configtest; then a2dissite -q newt-surf; die "Apache refuse la configuration : je l'ai désactivée."; fi
    systemctl reload apache2
    https apache ;;
  caddy)
    F=/etc/caddy/Caddyfile
    [ -f "$F" ] || die "Caddy tourne, mais $F est introuvable. Ajoute : $DOMAIN { reverse_proxy 127.0.0.1:$PORT }"
    if ! grep -qF "$DOMAIN" "$F"; then
      cp "$F" "$F.avant-newt"
      printf '\n%s {\n\treverse_proxy 127.0.0.1:%s\n}\n' "$DOMAIN" "$PORT" >> "$F"
    fi
    if ! caddy validate --config "$F" --adapter caddyfile; then [ -f "$F.avant-newt" ] && cp "$F.avant-newt" "$F"; die "Caddy refuse la configuration : je l'ai remise comme avant."; fi
    systemctl reload caddy ;;
  *)
    say "« $WHO » occupe déjà les ports web (souvent Docker, Traefik ou Nginx Proxy Manager)."
    echo "Je n'y touche pas. Voir la partie Docker de LISEZMOI.md pour relier $DOMAIN au jeu."
    exit 0 ;;
esac
say "C'est prêt : https://$DOMAIN  (télé : https://$DOMAIN/tv)"
