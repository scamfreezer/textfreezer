# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed by Dan (2026-12-09): the real visitor mix is unknown. Evidence on hand: visitors email asking what it costs, which means at least some of them read it as a paid vendor product. Design for a mixed crowd: developers who might ship it, scambaiting creators who might amplify it, bank/fintech people who might ask their devs for it, and curious people who saw it shared. Original outreach target (plans/demo-site.md) was scambaiting creators.

## Product Purpose

textfreezer (`@scamfreezer/textfreezer`) is a ~70-line MIT JavaScript library. `freeze(element)` installs a closure-captured MutationObserver that reverts any text, attribute or DOM edit inside the element, so a refund scammer on a screen-share cannot use DevTools to doctor a bank balance in front of a victim. Success: adoption. More pages ship it, more people star and share the repo.

## Positioning

Free and open source, MIT, one function call, no backend, no account, nothing to buy. The observer lives in a closure, so after load nothing in DevTools can reach it to switch it off. The scamfreezer.com page is itself frozen: the page is the proof.

## Operating Context

The threat is the standard refund-scam playbook: scammer on Zoom/AnyDesk inside the victim's browser, opens DevTools, edits the balance, claims an over-refund. textfreezer closes that window. It is a stall, not a cure: an attacker on their own machine with extensions or pre-load patching can beat any client-side defense, and the site says so plainly.

## Capabilities and Constraints

- Install: `npm install @scamfreezer/textfreezer`, or the UMD bundle from unpkg (`window.textfreezer.freeze`).
- Repo: https://github.com/scamfreezer/textfreezer. npm: https://www.npmjs.com/package/@scamfreezer/textfreezer.
- The site calls `freeze(document.body)` after all DOM setup; nothing in text nodes can change after load. Form inputs still work (value, not DOM). Attribute changes are not reverted.
- Static hosting (GitHub Pages), zero-bundler build in `demo/build.mjs`.

## Brand Commitments

- Scamfreezer is the umbrella brand; textfreezer is the library; `@scamfreezer/textfreezer` is the npm identifier. Footer bridge line: "textfreezer is a Scamfreezer project."
- Any demo bank is fictional ("Meridian Federal"). Never a real bank's name, colors or logo.
- No author name on the page; contact is dan@scamfreezer.com.
- User-facing copy: no em dashes, no AI-tell phrasing (see global writing rules).

## Evidence on Hand

- Live npm package v1.0.0, MIT. Public GitHub repo, 0 stars as of 2026-12-09 (do not display star counts).
- Demo GIF in README. The page itself is a working demo.
- No testimonials, adopters, press or usage numbers exist. Do not invent any.

## Product Principles

1. Say "free" and "open source" before anything else can suggest a price.
2. Let visitors break the page themselves; showing beats telling.
3. Be honest about limits. It's a stall that buys time, and saying so earns trust.
4. Make adoption a copy-paste: install line and one function call in plain view.
