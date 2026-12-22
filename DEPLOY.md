# AWS Lightsail ($12/mo, 2 GB RAM) + Certbot Deployment Guide

This deployment setup is tuned specifically for a **2 GB RAM AWS Lightsail instance** where **domain and SSL (Certbot)** are already configured.

- **Containers:** `app` (Next.js standalone + `/admin`) and `db` (`postgres:16-alpine`) — typically **~350–600 MB RAM** combined at runtime.
- **Port binding:** The app binds to **`127.0.0.1:3000`** only. Your existing Certbot reverse proxy (Nginx or Apache) continues owning ports `80` and `443`.
- **Database:** Isolated on an internal Docker network — port `5432` is never exposed publicly.

---

## 1. One-Time Server Prep (Lightsail Ubuntu/Debian)

### Install Docker & Docker Compose
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker "$USER"
# Log out and back in once, then verify:
docker --version && docker compose version
```

### Add 2 GB Swap (Important on 2 GB RAM!)
Prevents out-of-memory errors during Docker builds on Lightsail $12 plans:
```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

### Firewall (Lightsail Networking Tab)
- Keep **HTTP (`80`)** and **HTTPS (`443`)** open.
- Restrict **SSH (`22`)** to your own IP (or Lightsail browser SSH).
- Do **not** open ports `3000` or `5432`.

---

## 2. Clone & Configure `.env`

```bash
sudo mkdir -p /opt/agencywebsite
sudo chown "$USER":"$USER" /opt/agencywebsite
git clone git@github.com:amitsingh17051/myagencysite.git /opt/agencywebsite
cd /opt/agencywebsite
cp .env.example .env
```

Generate strong secrets:
```bash
openssl rand -hex 32   # Use for SESSION_SECRET
openssl rand -base64 24 # Use for POSTGRES_PASSWORD
```

Edit `.env`:
```env
SITE_URL=https://yourdomain.com
POSTGRES_USER=northstar
POSTGRES_PASSWORD=<your-strong-db-password>
POSTGRES_DB=northstar_db
SESSION_SECRET=<your-64-char-hex-secret>
COOKIE_SECURE=true
APP_BIND_HOST=127.0.0.1
APP_PORT=3000
ADMIN_SEED_EMAIL=you@yourdomain.com
ADMIN_SEED_NAME=Amit
ADMIN_SEED_PASSWORD=<strong-admin-password>
RUN_SEED_IF_EMPTY=true
```

---

## 3. Build & Start the Stack

```bash
docker compose up -d --build
docker compose ps
curl -s http://127.0.0.1:3000/api/health
```

Expected response: `{"status":"ok","db":"connected",...}`

On first startup, `docker-entrypoint.sh` automatically:
1. Applies the PostgreSQL schema (`prisma db push`).
2. Seeds your admin user, placeholder projects, cyber cafe menu & rates, services, FAQs, and settings (only runs when `users` table is empty).

---

## 4. Point Your Existing Certbot Proxy to `127.0.0.1:3000`

### Option A: Nginx + Certbot
Edit your existing site config (e.g., `/etc/nginx/sites-available/yourdomain.com`) inside the HTTPS `server { listen 443 ssl; ... }` block created by Certbot:

```nginx
# Keep Certbot's existing ssl_certificate / ssl_certificate_key lines!

client_max_body_size 10M;

location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
}

# Extra security headers (optional, complements Next.js middleware)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
server_tokens off;
```

Test and reload Nginx:
```bash
sudo nginx -t && sudo systemctl reload nginx
```

### Option B: Apache + Certbot
Enable proxy modules once:
```bash
sudo a2enmod proxy proxy_http headers rewrite
```
Inside your existing `<VirtualHost *:443>` config created by Certbot:
```apache
ProxyPreserveHost On
RequestHeader set X-Forwarded-Proto "https"
ProxyPass / http://127.0.0.1:3000/
ProxyPassReverse / http://127.0.0.1:3000/
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
```
Then reload:
```bash
sudo apache2ctl configtest && sudo systemctl reload apache2
```

---

## 5. Verify Certbot Auto-Renewal
```bash
sudo certbot renew --dry-run
```

---

## 6. Automated Daily Database Backups
```bash
crontab -e
```
Add:
```cron
0 3 * * * cd /opt/agencywebsite && ./scripts/backup-db.sh >> /var/log/agency-backup.log 2>&1
```
*(Optional: set `S3_BACKUP_BUCKET=s3://your-bucket/agency-backups` in `.env` and configure AWS CLI IAM credentials to copy backups off-server automatically.)*

---

## 7. Updating the Live Site Later
```bash
cd /opt/agencywebsite
git pull origin main
docker compose up -d --build
```
Your database volume (`pg_data`) and uploaded images (`uploads_data`) persist across rebuilds.
