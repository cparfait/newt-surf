# À fond les croquettes, sur ton serveur

## Tester à la maison, sans serveur

Avec Node.js installé (https://nodejs.org), dans le dossier `newt-surf` :

    node server.js --local

Ouvre sur la télé l'adresse affichée (pas `localhost`), puis scanne le QR code.
La télé, le téléphone et l'ordinateur doivent être sur le même Wi-Fi.
Si Windows demande une autorisation réseau, accepte pour les réseaux privés.

## 1. Créer le domaine chez OVH

Espace client OVH > Web Cloud > Noms de domaine > `cparfait.ovh` > Zone DNS > Ajouter une entrée > **A**

- Sous-domaine : `newt`
- Cible : l'adresse IPv4 de ton VPS (`curl -4 ifconfig.me` sur le VPS te la donne)

La prise en compte est souvent rapide, mais peut demander plusieurs heures.
N'ajoute pas d'entrée AAAA si l'IPv6 de ton VPS n'est pas configurée.

## 2. Installer

Depuis ton ordinateur, dans le dossier où se trouve le zip :

    scp newt-surf.zip UTILISATEUR@IP_DU_VPS:

Puis sur le VPS :

    sudo apt-get install -y unzip
    unzip -o newt-surf.zip
    sudo bash newt-surf/install.sh newt.cparfait.ovh

Le script installe le jeu comme service, le relie à nginx, Apache ou Caddy selon ce qui tourne déjà,
puis demande un certificat HTTPS gratuit. Il ne modifie pas tes autres sites.
Les ports 80 et 443 doivent être ouverts.

## 3. Jouer

1. Sur la télé, ouvre `newt.cparfait.ovh/tv` dans le navigateur.
2. Scanne le QR code avec le téléphone, ou ouvre `newt.cparfait.ovh/m` et tape les 4 lettres.
3. Appuie une fois sur OK sur la télécommande pour autoriser le son.

Le téléphone et la télé peuvent être sur deux réseaux différents.

### Tournoi de 2 à 8 joueurs

Sur la télé ou sur un téléphone, choisis « Tournoi », ou ouvre `newt.cparfait.ovh/tournoi`. Chacun scanne le QR code, puis joue à son tour : deux minutes au plus, trois vies, la même descente pour tous. Un joueur sans téléphone peut être ajouté depuis celui d'un autre. De 1 à 3 manches, une ville par manche, et un podium à la fin.

### Duel à deux

Sur la télé, choisis « Duel à deux » (ou sur le téléphone, « Duel à deux téléphones »), ou ouvre `newt.cparfait.ovh/duel`.
Le premier téléphone joue Newt, le second joue Moka. Les deux courent sur la même piste.
Le duel affiche deux jeux à la fois : si la télé rame, branche un ordinateur ou une box récente.
Sans téléphone, sur un ordinateur : barre d'espace pour lancer, ZQSD pour Newt, flèches pour Moka.

### Le vrai aboiement de Newt

Enregistre un aboiement court (moins d'une seconde) au format MP3, nomme-le `aboiement.mp3`, puis sur le VPS :

    sudo cp aboiement.mp3 /var/lib/newt-surf/

Recharge la page. Avec `--local`, mets-le dans le dossier `data`. Avec Docker : `docker compose cp aboiement.mp3 newt-surf:/data/`

## Depuis GitHub, avec mises à jour automatiques

    git clone https://github.com/cparfait/newt-surf ~/docker/newt
    sudo bash ~/docker/newt/maj.sh --auto

Le serveur vérifie ce dépôt toutes les 15 minutes et installe toute nouvelle version, en administrateur : ne donne le droit d'écrire ici qu'à des personnes de confiance.
Une version qui ne démarre pas est remplacée par la précédente. Arrêter : `sudo bash ~/docker/newt/maj.sh --stop`

## Avec Nginx Proxy Manager (Docker)

    cd newt-surf && sudo bash install-npm.sh newt.cparfait.ovh

Le script place le jeu sur le réseau Docker de Nginx Proxy Manager, sans ouvrir de port, puis affiche les valeurs à saisir dans « Add Proxy Host ».
Pour ouvrir son interface depuis ton ordinateur : `ssh -N -L 8181:127.0.0.1:81 UTILISATEUR@IP_DU_VPS`, puis http://localhost:8181
Mettre à jour : même commande avec le nouveau zip. Messages : `sudo docker logs newt-surf`.
Aboiement : `sudo docker cp aboiement.mp3 newt-surf:/data/`. Effacer un pseudo : `sudo docker stop newt-surf`, puis `sudo docker run --rm -v newt-data:/data newt-surf node server.js --effacer PSEUDO`, puis `sudo docker start newt-surf`.

## Avec Docker

    cd newt-surf && docker compose up -d --build

Relie ensuite ton proxy à `127.0.0.1:8095`, **WebSocket activé**, en lui faisant transmettre l'en-tête `Host`.
Si ton proxy tourne lui-même dans Docker, mets les deux conteneurs sur le même réseau et vise `newt-surf:8095`.
Pour Traefik, un exemple est dans `docker-compose.yml`.

## Entretien

- Mettre à jour : envoie le nouveau zip et relance les mêmes commandes.
- Voir les messages : `journalctl -u newt-surf -n 50`
- Tout retirer (avec nginx) :

      sudo systemctl disable --now newt-surf
      sudo rm -r /opt/newt-surf /var/lib/private/newt-surf /etc/systemd/system/newt-surf.service
      sudo rm /etc/nginx/conf.d/newt-surf.conf && sudo systemctl reload nginx

## Classement

Les 100 meilleurs scores par ville et ceux du défi du jour sont gardés dans `/var/lib/newt-surf/scores.json` : pseudo, score, distance et date.
Le serveur refuse les scores impossibles, mais un tricheur motivé peut passer. Pour effacer un pseudo :

    sudo systemctl stop newt-surf
    sudo NEWT_DATA=/var/lib/newt-surf node /opt/newt-surf/server.js --effacer PSEUDO
    sudo systemctl start newt-surf

Les os, les achats et les records personnels restent dans le navigateur de chaque appareil.
