#!/bin/bash
set -euo pipefail
cd "$HOME/myagencysite"
[[ $(id -un) == ec2-user && -f $HOME/scanprint.nCKZ4L/site.yml ]]
mkdir -p "$HOME/.agency-release"
for file in release.sh build.sh; do
  git show "$1:ops/$file" > "$HOME/.agency-release/$file.new"
  bash -n "$HOME/.agency-release/$file.new"
  mv "$HOME/.agency-release/$file.new" "$HOME/.agency-release/$file"
done
sudo tee /etc/systemd/system/agency-release.service >/dev/null <<'UNIT'
[Unit]
Description=Deploy tested MetroTechSeva agency revisions
After=network-online.target docker.service
[Service]
User=ec2-user
Type=oneshot
TimeoutStartSec=15min
ExecStart=/bin/bash /home/ec2-user/.agency-release/release.sh
UNIT
sudo tee /etc/systemd/system/agency-release.timer >/dev/null <<'UNIT'
[Unit]
Description=Check for GitHub Actions agency releases
[Timer]
OnActiveSec=10
OnUnitInactiveSec=90
AccuracySec=5
[Install]
WantedBy=timers.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now agency-release.timer
