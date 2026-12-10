# YantraMitra - local farm equipment rental

PromptWars x 7Blocks hackathon entry (10 December 2026), solo, challenge 2: **make essential farming equipment easier and more affordable to access within a local community**.

YantraMitra ("machine friend") is a single-page web app where a farmer can find a tractor, harvester, seed drill or pump a few kilometres away, see when it is free, and send a rental request to the owner. Owners list their machine once and accept or decline requests; accepted bookings block those dates so nobody double-books.

## Live demo

https://yantramitra.github.io/yantramitra-farm-equipment-rental/ (GitHub Pages, no build step)

| Farmer view | Booking conflict refused |
| --- | --- |
| ![Farmer view](docs/farmer-view.png) | ![Conflict](docs/booking-conflict.png) |

| Telugu interface | Mobile layout |
| --- | --- |
| ![Telugu](docs/telugu-view.png) | ![Mobile](docs/mobile-view.png) |

Screenshots are of the live demo, captured 10 December 2026.

## Why this problem

Small and medium farmers need machinery for a few days a season. Buying is out of reach, and the nearest rental shop may be a district away. At the same time, machines sit idle in the same villages for most of the year. In Guntur district, where this was built, a tractor standing idle in one village is often needed two kilometres away.

## What it does

**Farmer side**
- Search by machine name, village or owner; filter by equipment type and by distance (5/10/20/40 km).
- Pick a date you need it and the list shows only machines free that day.
- Open a machine to see price per day, condition, owner and a three-week availability strip (green = free, red = booked).
- Send a rental request with dates, name, phone and a note. Phone numbers are masked in the request list until the owner acts.

**Owner side**
- "My equipment" shows your listings, price and already-booked dates.
- Add a machine: type, model, price per day, condition, village, distance, optional photo (stored locally in the browser).
- Incoming requests show pending / confirmed / declined. Accepting a request writes those dates into the machine's bookings, and any later request that overlaps is refused with a clear message.

**Both**
- English and Telugu interface, one tap to switch.
- Works offline after the first load: no external fonts, images, libraries or API calls. Sample illustrations are inline SVG.
- Sample data for eight machines across six villages in Guntur district, so the whole flow can be demonstrated without live users. "Reset demo data" restores it.
- Keyboard reachable controls, visible focus rings, and a mobile-first layout.

## How to run

Open `index.html` in any browser. There is no build step, no server and no dependencies.

To try the full loop in two minutes:

1. As a farmer, search "tractor", open the Mahindra 575 DI, pick dates and send a request.
2. Switch to Owner (top right). The request is waiting. Accept it.
3. Switch back to Farmer and try to book the same dates again: the app refuses the overlap and the machine's strip shows those days as booked.

## Judging criteria from the brief, mapped to the app

| Brief asks for | Where it is |
| --- | --- |
| Equipment listings with type, photo, condition, price, availability dates, service area | Owner tab, add equipment; cards and detail sheet |
| Local discovery by type and location with distance filter | Farmer tab: search, type chips, distance select |
| Availability calendar that prevents booking conflicts | Three-week strip per machine; conflict check on request and on accept |
| Rental request flow | Detail sheet request form, owner accept/decline, status pills |
| Two roles: owner and farmer | Role switch in the header |
| Sample listings and simulated booking flow | Eight seeded machines, two seeded requests |
| Trust, accessibility, low-connectivity | Masked phone until accepted, keyboard focus, no external assets, works on a slow connection |
| Local languages and low-bandwidth mobile | Telugu/English toggle, single file, no images to download |

## Tech

Plain HTML, CSS and JavaScript in one file. Data lives in `localStorage`, so the demo keeps its state between reloads without a backend.

## Limits (stated honestly)

- It is a prototype: requests stay in the browser and nothing is sent to a real owner. There is no login, no payment and no SMS.
- Distance is the value the owner enters, not a map calculation.
- Photos are stored as data URLs in `localStorage`, so a very large photo is rejected; the app falls back to an illustration.

## Built by

Mandava Sai Kumar (Telugu Vaadi TV), Guntur district, Andhra Pradesh. Built during the PromptWars x 7Blocks hackathon day with an AI agent; the working prompts are recorded in [PROMPTS.md](PROMPTS.md).
