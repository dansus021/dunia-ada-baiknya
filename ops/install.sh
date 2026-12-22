#!/bin/bash
# Run as the site user, in the deployment directory after placing private keys.
set -euo pipefail
[[ "$PWD" == "$HOME/dunia-ada-baiknya" ]]
umask 077
test -s private/ai.key
test -s private/tunnel.json
test -s private/tunnel.yml
install_unit() {
  sudo install -m 0644 /dev/stdin "/etc/systemd/system/$1"
}
unit() {
  local name="$1" command="$2" options="$3"
  install_unit "dab-$name.service" <<EOF
[Unit]
Description=Dunia Ada Baiknya $name
After=network-online.target
Wants=network-online.target

[Service]
User=$USER
WorkingDirectory=$PWD
ExecStart=$command
$options
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=read-only
ProtectKernelTunables=true
ProtectControlGroups=true
UMask=0077

[Install]
WantedBy=multi-user.target
EOF
}
unit web "/usr/bin/node $PWD/site.cjs" "Restart=always
RestartSec=5
InaccessiblePaths=$PWD/private $PWD/state"
unit tunnel "$PWD/cloudflared --no-autoupdate tunnel --config $PWD/private/tunnel.yml run" "Restart=always
RestartSec=10
InaccessiblePaths=$PWD/private/ai.key"
unit update "/usr/bin/python3 -B $PWD/update.py" "Type=oneshot
TimeoutStartSec=4min
ReadWritePaths=$PWD/site $PWD/state
InaccessiblePaths=$PWD/private/tunnel.json"
install_unit dab-update.timer <<EOF
[Unit]
Description=Dunia Ada Baiknya hourly sync
[Timer]
OnCalendar=*-*-* *:11:00 UTC
Persistent=true
Unit=dab-update.service
[Install]
WantedBy=timers.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now dab-web.service dab-tunnel.service dab-update.timer
sudo systemctl is-active dab-web dab-tunnel dab-update.timer
