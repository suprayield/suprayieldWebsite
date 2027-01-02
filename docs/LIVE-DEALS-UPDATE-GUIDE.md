# Updating the Live Deal Room

All opportunities are in one file: `content/live-deals/deals.json`. Editing it changes the deal room, the
opportunity pages, the counts, the activity list and the sitemap. No layout work is needed.

You can also just send the details to Claude and ask for "a Live Deals data update".

## Before anything goes in the file

**The file and the website are public.** That includes records marked `unpublished`, because the code
repository is public. Never put any of these in it:

- street addresses (use suburb and state only)
- owner, seller, agent or tenant names, phone numbers or email addresses
- seller disclosures, inspection reports or private video links
- anything you do not have permission to advertise

Keep those details somewhere private. Before adding a deal, confirm that it is still available and that you
have permission to advertise it. If you are not sure, use `under_review` or leave it out.

## Status

| Status | Means | Listed | Counts as open for enquiries |
|---|---|---|---|
| `live` | Available now, permission to advertise confirmed | Yes, with the red LIVE light | Yes |
| `eoi` | Expressions of interest are being taken | Yes | Yes |
| `under_review` | Details, identity or terms still being confirmed | Yes | No |
| `coming_soon` | Will be offered later; not yet available | Yes | No |
| `closed` | Sold, leased, withdrawn or expired | No | No |

`publication` is separate: `published` shows the record on the website, `unpublished` hides it completely.

## Add a deal

1. Copy the template below into the `deals` list.
2. Give it the next `id` and a `slug` made of words only (for example `suburb-residential`).
3. Fill in only what you know. Use `null` (or `[]`) for anything unknown. Never estimate.
4. A picture is optional: leave `image` as `null`. Cards are text only; a picture appears only on the
   deal's own page. Use a real photograph only if you have permission, saved in `public/images/deals/`,
   with alt text that describes it. A stand-in picture needs alt text starting "Illustrative image".
5. Run `npm test`, then check the page before releasing. The tests refuse street addresses, phone numbers,
   email addresses and any percentage, so that an unverified yield cannot slip onto the site.

```json
{
  "id": 7,
  "slug": "suburb-residential",
  "title": "Residential Opportunity — Suburb",
  "suburb": "Suburb",
  "state": "WA",
  "assetTypes": ["residential"],
  "category": "Residential",
  "status": "under_review",
  "publication": "unpublished",
  "featured": false,
  "price": { "label": "To be confirmed", "basis": "Price not yet confirmed", "aud": null },
  "bedrooms": null,
  "bathrooms": null,
  "carSpaces": null,
  "landSqm": null,
  "rent": null,
  "appraisal": null,
  "lease": null,
  "summary": "One or two factual sentences.",
  "features": ["A confirmed feature"],
  "potential": [],
  "diligence": ["What a buyer should check"],
  "further": null,
  "videoUrl": null,
  "image": null,
  "added": "YYYY-MM-DD",
  "updated": "YYYY-MM-DD",
  "history": [{ "date": "YYYY-MM-DD", "event": "Added as under review" }]
}
```

Asset types: `residential`, `dual-occupancy`, `commercial`, `acreage-land`, `development`, `hospitality`,
`strategic`.

## Update, pause or close a deal

- **Any change:** edit the fields, set `updated` to today and add a line to `history` that says what
  changed. Only record things that happened.
- **Price or rent:** change `price.label` and `price.aud` together. Say where a figure came from in
  `basis` or `rent.label`.
- **Pause:** set `status` to `under_review`, or `publication` to `unpublished` to hide it at once.
- **Close:** set `status` to `closed`. It leaves the deal room and the sitemap; its old page says it is
  closed and asks search engines not to index it. To remove the page too, set `publication` to `unpublished`.
- **Order:** every deal gets the same size of card, newest first. The `featured` field is not shown at present.

## Release

Changes go live only when they are deployed: make them on a branch, open a pull request, check the preview
and merge. The "added in the last 30 days" count refreshes by itself once a day.
