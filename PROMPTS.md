# Prompts used during the build

This entry was built on the hackathon day with an AI agent. The prompts below are the working instructions that shaped the app, in the order they were used. Short quotes, not full transcripts.

## 1. Choosing the challenge

> "Read the four challenge briefs on the dashboard: medical report explainer, farm equipment rental, student simulations, space weather. Pick the one a solo builder can finish to a working demo in six hours with no external API, and justify it against the judging rubric printed in the brief."

Chosen: the farm equipment rental platform, because its rubric (discovery, comparison, booking conflicts, trust, low bandwidth) maps to features that can be finished and demonstrated in one day, and needs no keys or live data.

## 2. Feature pass from the brief

> "Turn the brief's 'what the solution should do' list into a feature checklist: listings with type, photos, condition, price, availability and service area; discovery by type and location; an availability calendar that prevents conflicts; a rental request flow; two roles. Mark anything that cannot be built in the time budget."

## 3. Data model and seed content

> "Design the data model for machines and requests in localStorage. Seed eight realistic machines across villages near Guntur - tractor, harvester, seed drill, pump, rotavator, sprayer, power tiller, paddy transplanter - with prices a local farmer would recognise, and give two of them to the demo owner so the Owner tab has something to accept."

## 4. Building the interface

> "Build one self-contained index.html: no libraries, no external fonts or images, inline SVG illustrations for each machine type, mobile-first layout, a farmer view with search, type chips, distance and date filters, and an owner view with listings and requests."

## 5. Conflict handling

> "Add a three-week availability strip to each machine (green free, red booked). A rental request must be refused with a clear message if its dates overlap a confirmed booking, and accepting a request must write those dates into the machine's bookings so the same dates cannot be booked twice."

## 6. Language and accessibility

> "Add an English/Telugu toggle that covers every label, placeholder and status word, and make the app keyboard reachable with visible focus rings."

## 7. Verification pass

> "Check the inline JavaScript parses, check every translation key used exists in both languages, and walk the full loop: request, accept, then try to book the same dates again."

## Notes

- The agent wrote the code; the problem choice, the honesty constraints (demo data must be labelled as demo, no fake live users) and the final review were mine.
- No external API, no backend, no third-party code is used, so the entry has no keys or accounts to leak.
