#!/bin/bash
set -euo pipefail
[[ $1 =~ ^[0-9a-f]{40}$ ]]
{
  cat Dockerfile
  echo
  echo "RUN echo $1 > /app/.next/static/release-$1.txt"
} | docker build -t "$2" -f - .
