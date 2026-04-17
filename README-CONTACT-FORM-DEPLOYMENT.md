# 1tokLab Contact Form + GitHub Deployment Setup

This package now includes a real email-enabled contact form backend and an updated GitHub Actions deployment pipeline.

## What was added
- `server.js` — Node/Express contact API
- `package.json` — backend dependencies
- `.env.example` — SMTP environment template
- `deploy/1toklab-contact.service` — systemd service definition
- updated `contact.html`
- updated `assets/js/main.js`
- updated `nginx-1toklab.conf`
- updated `.github/workflows/deploy.yml`

## Server-side setup

### 1. Install Node.js on the server
Use Node.js 20 LTS:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
node -v
npm -v
```

### 2. Create the production environment file
Inside `/var/www/1toklab.com` create `.env`:

```bash
nano /var/www/1toklab.com/.env
```

Paste and save:

```env
PORT=3001
CONTACT_TO=admin26@1toklab.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=admin26@1toklab.com
SMTP_PASS=YOUR_GOOGLE_APP_PASSWORD
ALLOWED_ORIGIN=https://1toklab.com
```

### 3. Generate a Google App Password
For Gmail / Google Workspace SMTP, use an App Password for the mailbox `admin26@1toklab.com`.

Then place that generated 16-character app password into `SMTP_PASS`.

### 4. Install backend dependencies
```bash
cd /var/www/1toklab.com
npm install --omit=dev
```

### 5. Install the systemd service
```bash
cp /var/www/1toklab.com/deploy/1toklab-contact.service /etc/systemd/system/1toklab-contact.service
systemctl daemon-reload
systemctl enable 1toklab-contact.service
systemctl start 1toklab-contact.service
systemctl status 1toklab-contact.service
```

### 6. Update Nginx
Copy the provided config if needed:

```bash
cp /var/www/1toklab.com/nginx-1toklab.conf /etc/nginx/sites-available/1toklab.com
ln -sf /etc/nginx/sites-available/1toklab.com /etc/nginx/sites-enabled/1toklab.com
nginx -t
systemctl reload nginx
```

### 7. Test the API locally on the server
```bash
curl http://127.0.0.1:3001/health
```

Expected result:
```json
{"ok":true,"service":"1toklab-contact-api"}
```

### 8. Test the live contact endpoint
```bash
curl -X POST https://1toklab.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Website Test","email":"admin26@1toklab.com","organisation":"1tokLab","interest":"Website development","message":"This is a live contact form test from the production server."}'
```

## GitHub repository setup

### 1. Create the repository on GitHub
- Visibility: Public or Private
- Add README: No
- Add .gitignore: None
- Add License: None

### 2. Push local project
```powershell
cd "C:\Users\MY PC\Documents\1toklab-website"
git init
git add .
git commit -m "Production website with contact API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/1toklab-website.git
git push -u origin main
```

### 3. Create deployment SSH key on Windows
```powershell
ssh-keygen -t ed25519 -C "1toklab-deploy" -f "$HOME\.ssh\1toklab_deploy"
```

### 4. Add the public key to the server
Display the public key:
```powershell
type "$HOME\.ssh\1toklab_deploy.pub"
```

On the server:
```bash
mkdir -p /root/.ssh
nano /root/.ssh/authorized_keys
chmod 700 /root/.ssh
chmod 600 /root/.ssh/authorized_keys
```

### 5. Add GitHub repository secrets
Add these repository secrets:
- `DEPLOY_HOST` = `139.59.124.74`
- `DEPLOY_USER` = `root`
- `DEPLOY_KEY` = contents of `1toklab_deploy` private key
- `DEPLOY_PATH` = `/var/www/1toklab.com`

### 6. Push an update
```powershell
git add .
git commit -m "Enable live contact form"
git push
```

GitHub Actions will deploy the website, install dependencies, and restart the API service.

## Recommended Gmail / Google Workspace notes
- Use `admin26@1toklab.com` as the SMTP user.
- Keep the `.env` file on the server only.
- Never commit the app password into GitHub.

## Useful checks
```bash
systemctl status 1toklab-contact.service
journalctl -u 1toklab-contact.service -n 50 --no-pager
curl http://127.0.0.1:3001/health
nginx -t
```
