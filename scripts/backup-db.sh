#!/usr/bin/env bash
set -euo pipefail

# Automated PostgreSQL backup script for Docker Compose deployment.
# Cron example (daily at 3 AM):
#   0 3 * * * cd /opt/agencywebsite && ./scripts/backup-db.sh >> /var/log/agency-backup.log 2>&1

BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

if [ -f .env ]; then
  # shellcheck disable=SC2046
  export $(grep -v '^#' .env | xargs)
fi

DB_USER="${POSTGRES_USER:-northstar}"
DB_NAME="${POSTGRES_DB:-northstar_db}"
OUT_FILE="${BACKUP_DIR}/db_${DB_NAME}_${TIMESTAMP}.sql.gz"

echo "[$(date -Iseconds)] Starting backup to ${OUT_FILE}..."
docker compose exec -T db pg_dump -U "$DB_USER" "$DB_NAME" | gzip > "$OUT_FILE"

if [ -n "${S3_BACKUP_BUCKET:-}" ]; then
  echo "[$(date -Iseconds)] Uploading backup to ${S3_BACKUP_BUCKET}..."
  aws s3 cp "$OUT_FILE" "${S3_BACKUP_BUCKET}/$(basename "$OUT_FILE")"
fi

echo "[$(date -Iseconds)] Pruning backups older than ${RETENTION_DAYS} days..."
find "$BACKUP_DIR" -name "db_*.sql.gz" -type f -mtime +"$RETENTION_DAYS" -delete

echo "[$(date -Iseconds)] Backup complete."
