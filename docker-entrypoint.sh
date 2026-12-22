#!/bin/sh
set -e

echo "Applying database schema..."
(cd /prisma-cli && ./node_modules/.bin/prisma db push --schema=./prisma/schema.prisma --skip-generate)

if [ "${RUN_SEED_IF_EMPTY:-true}" = "true" ]; then
  echo "Checking seed data..."
  (cd /prisma-cli && node ./prisma/seed.mjs)
fi

echo "Starting Next.js server..."
exec "$@"
