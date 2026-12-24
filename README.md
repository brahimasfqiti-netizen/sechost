# SECURITY HOST
Needs Node 22.13+.

    npm install
    cp .env.example .env.local
    npm run dev          # production: npm run build && npm start

## Payments
Set APP_URL and STRIPE_SECRET_KEY. In Stripe, add a webhook to APP_URL/api/stripe for
checkout.session.completed and checkout.session.async_payment_succeeded, then set STRIPE_WEBHOOK_SECRET.
Test with test-mode keys first. Orders become "paid" only through the signed webhook.

## Before going live
- Edit lib/plans.js: prices, specs and locations are samples.
- Check every security, uptime and support claim against your real infrastructure.
- Serve over HTTPS behind a proxy that overwrites X-Forwarded-For (used for rate limiting).
- Use a host with a persistent disk; back up data/app.db (not encrypted at rest).
- Add privacy policy and terms pages.

## Not included
Admin editing (the panel is read-only), server provisioning, domain registrar
integration, automatic renewals, emails, password reset.

## Install as an app (PWA)
Works on the production build over HTTPS (or localhost). Chrome/Edge show an Install button in the footer; on iPhone use Safari > Share > Add to Home Screen.

## Admin
Set ADMIN_PASSWORD (16+ characters), open /admin, user name: admin. Use HTTPS only.

## Test account
User: tester, password: noro134 (from TESTER_PASSWORD). Delete that line before going live.
