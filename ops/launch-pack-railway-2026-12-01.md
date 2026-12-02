# Alosnat launch pack: Railway + DNS (prepared 1.12.2026)

Status: prepared, nothing pushed or changed. Steps marked **Michael** are his (push to GitHub, Railway account, DNS).

## What I found today

1. **GitHub main is still the first import.** origin/main = 952bfa2. Local main is 2 commits ahead, plus all of today's work uncommitted (silos, Tab 1, QA fixes). Railway builds from GitHub, so what Railway serves now is the old import, not this site.
2. **Railway ignores `_redirects` and `_headers`.** Railway (Railpack) serves a static Astro build with Caddy (railpack.com/languages/node). Without a fix, the 35 old-URL redirects and the security headers would do nothing on the live site.
   **Fixed locally:** `scripts/make-caddyfile.mjs` builds a root `Caddyfile` from `public/_redirects` and `public/_headers`. It also handles www to alosnat.com and the designed 404 page. It runs in prebuild, and `npm run verify` fails if the Caddyfile is out of date. Railpack uses a root `Caddyfile` in place of its default (railpack source, core/providers/node/spa.go).
   **Not tested yet:** Caddy isn't installed on this PC. The first Railway build is the real test: its build log runs `caddy fmt` on the file.
3. **The email on the new site did not exist.** The footer, the Contact page and the About schema said osnat@alosnat.co.il, but alosnat.co.il has no DNS (NXDOMAIN), so mail to it would bounce. **Fixed locally:** changed to aloeosnat@gmail.com, the address on today's live site and in the privacy policy. The accessibility statement still has Osnat972@gmail.com, copied from the old site. Ask Osnat which address she wants everywhere.
4. **Mail on alosnat.com runs on the old server.** The MX record is `alosnat.com` itself (82.166.38.20), and mail.alosnat.com is a CNAME to the root. Moving the root to Railway would break any @alosnat.com mailbox. The new site uses none, but Osnat may have one.
5. **The root domain needs CNAME flattening.** Railway gives a CNAME target plus a TXT verification record, and no fixed IP. At the root it needs CNAME flattening or ALIAS (docs.railway.com/networking/domains/working-with-domains). DNS is at funet.co.il (ns1/ns2), which is not on Railway's list either way. If funet can't do it, the documented route is moving the nameservers to Cloudflare (free).

## Launch steps

| # | Step | Who |
|---|------|-----|
| 1 | Commit today's work locally (silos, Tab 1, Caddyfile, email fix) | Claude, on Michael's OK |
| 2 | Push main to GitHub. Railway rebuilds. | **Michael** (git push works only from his terminal) |
| 3 | In Railway: check the build log shows "Using custom Caddyfile" and passes. Note the *.up.railway.app URL. | **Michael** signs in; Claude can read the log after |
| 4 | Test the Railway URL: `node scripts/verify-http.mjs https://<app>.up.railway.app`, plus 5 redirects (one Hebrew), the headers and a 404 | Claude |
| 5 | Railway, then Settings, then Domains: add alosnat.com and www.alosnat.com. Copy the CNAME and TXT values for each. (www needs the Hobby plan or higher.) | **Michael** |
| 6 | DNS, before touching the root: change `mail` from a CNAME to an A record pointing to 82.166.38.20, and set MX to `mail.alosnat.com`. SPF already lists ip4:82.166.38.20, so it stays. | **Michael** (funet panel) |
| 7 | DNS: root = CNAME/ALIAS to the Railway target, www = CNAME to the Railway target, plus both TXT records. Lower the TTL first if funet allows. If funet can't do a root CNAME, move the nameservers to Cloudflare, copy every record, then do this step there (SSL mode "Full", not "Full (Strict)"). | **Michael** |
| 8 | Wait for SSL (Railway: usually within an hour of DNS). Then I run the full check on https://alosnat.com: verify-http, 35 redirects, headers, sitemap, robots, a phone-width check | Claude |
| 9 | Search Console: submit sitemap_index.xml and watch coverage for 2 weeks | Claude prepares, **Michael** clicks if the account needs him |

**Rollback:** set the root A record back to 82.166.38.20 and remove the www CNAME. The old site stays on the old server untouched until we decide to retire it.

## Still open before Saturday

- Osnat's answers: hours and area for Contact, and which email address she wants everywhere.
- The old site's server (82.166.38.20) keeps running until after launch. Don't cancel it before mail is confirmed.
