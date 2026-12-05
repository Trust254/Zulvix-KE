# Zulvix-KE public website — pre-launch checklist

## Draft implementation
- Public page: `welcome.html` (root-level URL: `/welcome.html`)
- Branch: `feature/public-website-trust-centre`
- This page is deliberately separate from the existing member application at `/index.html`.
- No existing wallet, payment, TAP ASSET, loan, authentication, database, or Render configuration was changed.

## Before public release
The following items must be verified and supplied by the business owner. Do not publish invented details.

1. Business name supplied by owner: **Zulvix-KE**. Confirm whether this is the registered legal entity name and add verified registration details, where applicable.
2. Customer-support email supplied by owner: **zulvixkesupport@gmail.com**. Business address and support phone are pending; do not invent either detail or present a placeholder as verified contact information.
3. Approved privacy notice and data-protection contact details.
4. Current terms of service and membership terms.
5. Exact level prices, benefits, eligibility rules, tap limits, reward calculations and withdrawal rules, cross-checked against production code.
6. Current loan eligibility, pricing, fees, repayment terms, complaint process and regulatory classification/licensing position.
7. Official M-Pesa payment instructions and support escalation path.
8. Confirm whether the existing public Google verification metadata and favicon should also be added to the new page.
9. Confirm that the page's service descriptions match what is actually enabled in production.

## Required QA
- Test at 360px, 390px, 768px, 1024px and desktop widths.
- Test navigation menu and all section anchors on mobile and desktop.
- Confirm all portal links resolve to the existing member portal.
- Check keyboard navigation, focus states, contrast and screen-reader labels.
- Verify page metadata, favicon, social preview and sitemap/canonical URL.
- Confirm no member data, account values, private API responses, secrets or admin controls are present.
- Confirm the public page does not imply guaranteed earnings, guaranteed loan approval, bank status, deposit protection or regulatory authorization.
- Run an HTML validator and browser smoke tests before merging.

## Release safety
This is a draft on a feature branch. Do not merge to `main` or deploy until the owner has reviewed the page, verified all business/legal details, and approved launch. The existing member portal remains unchanged.
