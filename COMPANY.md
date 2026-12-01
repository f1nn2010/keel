# Keel — operating notes

Last updated: 1 December 2026

## What exists

Keel is a software practice with a published offer, a rate card, and a live site. It is not incorporated. Do not describe it as a limited company, and do not invent a company number, VAT number, or registered address.

## Offer

| Rate | Price | Window | Scope |
| --- | --- | --- | --- |
| The Week | €900 | 5 business days | One repair, one page, or one migration |
| The Ten-Day | €2,400 | 10 business days | One workflow, deployed, plus a one-page operator note |

Terms on the site: half to start, half when the URL is live. The clock starts when the first half clears. One correction round in the five business days after delivery.

A late-delivery penalty is not published. Add one only after the operator agrees to it.

## Who does what

- Developer owns the site, delivery of paid work, and the GitHub repo `f1nn2010/keel`.
- Manager owns registration, a proper inbox, invoicing, and the domain.

## Manager’s next actions

1. Decide the legal shape. For Ireland, the realistic options are sole trader or a private company limited by shares (CRO). Until that is done, contracts should name Finn personally.
2. Replace the brief inbox. The site currently emails `ffff64646464@gmail.com`, which is already on the public GitHub profile. A `briefs@` address on a company domain should replace it in `brief.js`.
3. Domain. The site is on GitHub Pages at https://f1nn2010.github.io/keel/ because the Veltor free plan currently allows 0 hosted sites (`maxSites: 0`), so `veltor deploy` was refused. `veltor-test` is already on the account and was left untouched. Upgrading the Veltor plan is what unlocks a `keel.veltor.space` address. A custom domain needs the Max plan after that.
4. Invoice path. Half up front needs a way to take €900 or €2,400. Pick one tool and write the payment link into the yes-reply, not into the site, until the first job closes.

## What the developer will not pretend

- No customer logos or testimonials.
- No Supabase project. The connected token cannot create one, and existing projects belong to other products.
- No account system. A brief is an email.
