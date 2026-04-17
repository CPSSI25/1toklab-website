# 1tokLab Website Deployment Guide

This package contains a live-ready static website for **1tokLab Digital Innovations Ltd**.

## Package contents

- `index.html` - main website page
- `assets/css/styles.css` - website styling
- `assets/js/main.js` - website interactions
- `assets/images/` - logos used on the site
- `assets/icons/` - favicon and web app icons
- `site.webmanifest` - PWA manifest
- `robots.txt` - search engine instructions
- `sitemap.xml` - search indexing support
- `nginx-1toklab.conf` - sample Nginx virtual host file

---

## Step 1: Point your domain to your server

Go to the DNS management section for **1toklab.com** and create or confirm these records:

| Type | Host | Value |
|------|------|-------|
| A | @ | 139.59.124.74 |
| A | www | 139.59.124.74 |

Then wait for DNS propagation. This can be quick, but allow up to several hours.

---

## Step 2: Connect to your server

SSH into your Linux server:

```bash
ssh root@139.59.124.74
```

If you use a non-root sudo user, log in with that account instead.

---

## Step 3: Install Nginx

For Ubuntu or Debian:

```bash
sudo apt update
sudo apt install nginx -y
```

Check status:

```bash
sudo systemctl status nginx
```

Enable auto-start:

```bash
sudo systemctl enable nginx
```

---

## Step 4: Create the website folder

```bash
sudo mkdir -p /var/www/1toklab.com
sudo chown -R $USER:$USER /var/www/1toklab.com
```

---

## Step 5: Upload the website files

From your computer, upload the extracted website files into:

```bash
/var/www/1toklab.com
```

You can use:

- **WinSCP** on Windows
- **scp** from terminal
- your hosting provider file manager

Example using `scp` from your local machine:

```bash
scp -r 1toklab-website/* root@139.59.124.74:/var/www/1toklab.com/
```

---

## Step 6: Add the Nginx site configuration

Copy the provided Nginx file into the sites-available folder:

```bash
sudo cp /var/www/1toklab.com/nginx-1toklab.conf /etc/nginx/sites-available/1toklab.com
```

Enable it:

```bash
sudo ln -s /etc/nginx/sites-available/1toklab.com /etc/nginx/sites-enabled/
```

Remove the default site if necessary:

```bash
sudo rm -f /etc/nginx/sites-enabled/default
```

Test configuration:

```bash
sudo nginx -t
```

Reload Nginx:

```bash
sudo systemctl reload nginx
```

At this stage, `http://1toklab.com` should load.

---

## Step 7: Open firewall ports

If UFW is enabled:

```bash
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

---

## Step 8: Secure the site with SSL

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
```

Request the SSL certificate:

```bash
sudo certbot --nginx -d 1toklab.com -d www.1toklab.com
```

Choose the redirect option when prompted so HTTP automatically redirects to HTTPS.

Test automatic renewal:

```bash
sudo certbot renew --dry-run
```

After this, your site should be live at:

- `https://1toklab.com`
- `https://www.1toklab.com`

---

## Step 9: Update business content before launch

Before public release, review and adjust the following in `index.html`:

- public business email
- public phone numbers
- service descriptions
- enquiry form handling
- legal footer wording if required

The current contact form is a front-end placeholder only. For real enquiries, connect it to:

- Formspree
- Netlify Forms
- a custom PHP or Node backend
- a mail API service

---

## Step 10: Future upgrades you may want

You can later add:

- project portfolio pages
- live contact form backend
- blog or news page
- WhatsApp floating button
- analytics
- downloadable brochures
- client login or product portal

---

## Quick deployment checklist

- [ ] Domain A records point to `139.59.124.74`
- [ ] Nginx installed
- [ ] Files uploaded to `/var/www/1toklab.com`
- [ ] Nginx config enabled
- [ ] Firewall opened for web traffic
- [ ] SSL certificate installed
- [ ] Final text and contact details reviewed

