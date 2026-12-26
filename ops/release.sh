#!/bin/bash
set -euo pipefail
umask 077
export GIT_TERMINAL_PROMPT=0
cd "$HOME/myagencysite"
state="$HOME/.agency-release"
mkdir -p "$state"
exec 9>"$state/lock"
flock -n 9 || exit 0
image=myagencysite-app
dc=(docker compose -f docker-compose.yml -f "$HOME/scanprint.nCKZ4L/site.yml")
launch() {
  "${dc[@]}" up -d --no-deps --no-build --wait --wait-timeout 110 app
}
rollback() {
  echo "Restoring previous agency image"
  docker tag "$image:rollback" "$image:latest" && launch && rm -f "$state/pending"
}
if [[ -f $state/pending ]]; then
  rollback
  exit 1
fi
[[ $(git branch --show-current) == main && -z $(git status --porcelain) ]]
old=$(git rev-parse HEAD)
remote=$(git ls-remote origin refs/heads/main refs/heads/agency-ready)
sha=$(awk '$2=="refs/heads/main"{print $1}' <<<"$remote")
ready=$(awk '$2=="refs/heads/agency-ready"{print $1}' <<<"$remote")
[[ $sha =~ ^[0-9a-f]{40}$ ]]
[[ $sha != "$old" && $sha == "$ready" ]] || exit 0
[[ ! -f "$state/failed-$sha" ]] || exit 0
git fetch --no-tags origin main
[[ $(git rev-parse FETCH_HEAD) == "$sha" ]] || exit 0
git merge-base --is-ancestor "$old" "$sha"
# Never deploy schema, container configuration or print changes unattended.
git diff --exit-code "$old" "$sha" --quiet -- prisma Dockerfile docker-compose.yml docker-entrypoint.sh src/app/print src/app/api/print src/lib/print.ts
[[ $(df -Pm . | awk 'NR==2{print $4}') -gt 6000 ]]
"${dc[@]}" config --quiet
id=$("${dc[@]}" ps -q app)
[[ $(docker inspect -f '{{json .Config.Entrypoint}}' "$id") == '["node","server.js"]' ]]
prior=$(docker inspect -f '{{.Image}}' "$id")
temp=$(mktemp -d)
finish() {
  rc=$?
  trap - EXIT
  if [[ -f "$state/pending" ]]; then
    rollback || echo "Manual recovery required"
    rc=1
  fi
  rm -rf -- "$temp"
  exit "$rc"
}
trap finish EXIT
git archive "$sha" | tar -xC "$temp"
touch "$state/failed-$sha"
echo "Building $sha"
(cd "$temp" && bash "$state/build.sh" "$sha" "$image:candidate")
asset=/app/.next/static/chunks/main-app-05a5fe279f4f6e20.js
expected=$(docker exec "$id" sha256sum "$asset")
[[ $(docker run --rm --network none --entrypoint sha256sum "$image:candidate" "$asset") == "$expected" ]]
[[ $(git ls-remote origin refs/heads/main refs/heads/agency-ready) == "$remote" ]]
docker tag "$prior" "$image:rollback"
echo "$sha" > "$state/pending"
docker tag "$image:candidate" "$image:latest"
launch
url=https://metrotechseva.com
check() {
  curl --resolve metrotechseva.com:443:127.0.0.1 -fsS --max-time 10 --retry 1 "$url$1"
}
check "/_next/static/release-$sha.txt" | grep -Fx "$sha"
check /api/health | grep -q '"db":"connected"'
for path in / /about /services /process /contact /work /cyber-cafe /print /api/print; do
  check "$path" >/dev/null
done
git merge --ff-only "$sha"
rm -f "$state/pending" "$state/failed-$sha"
echo "Live $sha"
