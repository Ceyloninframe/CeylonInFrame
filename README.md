# Ceylon in Frame website

A single-page site built around the **Ceylon in Frame 2027 calendar**. Visitors browse the twelve months, see each photograph, and check Sri Lankan public holidays and Poya days. It is plain HTML, CSS and JavaScript, with no build step, framework or backend.

## Preview

Double-click `index.html`. Everything is local except the two Google Fonts (Playfair Display and Jost), which need an internet connection.

## What's on the page

- **Calendar:** month photo, date grid and holidays. Change month with the month strip, the arrow buttons, the left and right arrow keys, or a swipe on the photo. It opens on the current month during 2027, and on January at any other time.
- **Links to a month:** add the month name to the address, e.g. `index.html#april`.
- **Holidays:** all 25 public holidays, with Poya days marked and the next holiday highlighted.
- **Downloads:** a light PDF (7 MB) and the original print-quality PDF (54 MB).
- **Gallery, films and about**, with social links in the footer.

## Editing

Everything is in `index.html`.

- **Channel links and email:** `SITE_CONFIG`, near the top of `<body>`.
- **Captions, holidays and colours:** `MONTHS`, just below it. Each holiday is `[day, name, true]`; leave out `true` if it is not a Poya day.
- **Month photos:** `images/calendar/01.webp` to `12.webp`, plus a 240 px wide `-thumb.webp` for each. They are cropped from the PDF pages. To use an original photo, replace the file with one of the same name, about 1800 × 1012 px.

After changing `MONTHS`, check it against the printed calendar with Node.js:

    node check-calendar.mjs

If an official amendment moves a holiday, update both `MONTHS` and the `PRINTED` list in `check-calendar.mjs`.

## Publishing

Upload this folder to any static host, such as Netlify, Cloudflare Pages or GitHub Pages. Before launch:

- Add an `og:image` tag with the full address of a photo, so shared links show a picture.
- Add a contact email in `SITE_CONFIG` if you want enquiries.
- Test the site on a real phone.

`images/calendar-2027-cover.webp` and `images/calendar-2027-preview.webp` are no longer used by the page.

## Official profiles

- YouTube: https://www.youtube.com/@CeylonInFrameLK
- Facebook: https://www.facebook.com/CeylonInFrameLK
- Instagram: https://www.instagram.com/ceyloninframe
- TikTok: https://www.tiktok.com/@ceyloninframelk
