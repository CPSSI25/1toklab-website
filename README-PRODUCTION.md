# 1tokLab Production Website System

This package contains an upgraded production-style static website for **1tokLab Digital Innovations Ltd**.

## Included
- Multi-page website:
  - `index.html`
  - `about.html`
  - `products.html`
  - `contact.html`
- Production styling and JS
- Floating WhatsApp CTA
- Product filtering on the Products page
- SEO-ready metadata
- `.gitignore`
- `LICENSE`
- Nginx configuration
- GitHub Actions deployment workflow

## Important GitHub note
When creating the GitHub repository:
- Set **Visibility** to the option you want (Public is suitable for a public website).
- For **Add .gitignore**: choose **None**
- For **Add License**: choose **None**

Reason: those files already exist inside this package and will be pushed from your local folder.

## Deployment path
Upload the files to:

`/var/www/1toklab.com`

## Nginx enable
```bash
ln -sf /etc/nginx/sites-available/1toklab.com /etc/nginx/sites-enabled/1toklab.com
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

## SSL
```bash
certbot --nginx -d 1toklab.com -d www.1toklab.com
```

## GitHub auto-deploy
Create these GitHub repository secrets:
- `DEPLOY_HOST`
- `DEPLOY_USER`
- `DEPLOY_KEY`
- `DEPLOY_PATH`

Suggested values:
- `DEPLOY_HOST` = `139.59.124.74`
- `DEPLOY_USER` = `root`
- `DEPLOY_PATH` = `/var/www/1toklab.com`

## Optional next upgrades
- Contact form backend
- Analytics
- Blog / insights section
- Portfolio / case studies
- Mailbox integration with `admin@1toklab.com`
