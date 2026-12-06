# Changelog

Versioning scheme of this portfolio:

| Version | Meaning |
|---|---|
| `v1.0.0-beta.N` | Work in progress for 2026–2027 — structure in place, content still being written |
| `v1.0.0` | First complete version: every tab filled with final content |
| `v1.x` | Additions and fixes during the year |
| `v2.x`, `v3.x`… | Major changes: new school year, new position, major project, redesign |

## v1.1.0 — in progress

- Career: second My Job Glasses interview written up (Thanusan Ramesh, Validation and Integration Lead at SNCF Réseau, 4 Dec. 2026): why, what I learnt, impact; the scheduled card is gone
- Career: the specialty block now shows the S9 option I am aiming for (Embedded Systems and Industrial IoT) and the other options
- Mobility: the three Thales mobilities happen on company time, from June to August 2028, not in S9 (S9 stays at N7); periods, lede, requirement and map caption corrected; the requirement is at least 9 weeks abroad, 12 recommended (the 17 weeks were wrong)

## v1.0.0 — 2026-12-03

First public release: the repository goes public and GitHub Pages serves the site. The commit history before this version is squashed into one commit. README rewritten for the public repository (the site, its tabs, the code layout and the course checklist); empty .gitkeep files removed. The entries below were written during beta 2.

- Single page: the six tabs are anchors to sections, smooth scrolling, scroll-spy with a sliding indicator
- Project case studies open in a dialog (`#projects/<id>`, shareable link)
- New sober visual direction; background of hexagonal radio cells with a slow "handover"
- Welcome: full name, ENSEEIHT and Thales logos, new one-line introduction, key facts with uptime counter
- Projects: final-year BUT project "Connected parking simulator" (photos, report, GitHub links)
- Career: EDF apprenticeship (2024–2026) and previous education added
- Links from beta.1 (`#/career`) still work
- Welcome: profile photo in the hexagon, official ENSEEIHT and Thales logos; key facts strip and Now–Past–Future cards removed (they belong to the pitch video)
- Wider layout (1360 px)
- Career: logos on Thales and ENSEEIHT entries, city and GPS coordinates on every entry (Thales: Gennevilliers), ENSEEIHT department (SN), coverage map of France with the places of my path
- LinkedIn link, back-to-top button
- Background redrawn as the textbook cellular schematic: tri-sector sites on cell corners, a terminal wandering at random between sectors (handover), always on screen and clear of the photo and cards
- Welcome, more minimal: larger portrait; ENSEEIHT and Thales as two logo cells joined to it on one tri-sector site; intro paragraph and logo cards removed; two short lines under the lead
- Launch animation: coverage spreads, status line searches then connects, hero elements and cells come in one after another
- Projects: filters removed; the connected-parking case study rewritten as a short report (Class 4 method: abstract, introduction with problem and objectives, design choices, results, conclusion and perspectives, numbered figures, references) with a new functional diagram
- Six distinct pages again, one per tab (`#welcome`, `#projects`…), to match the six-tab framework: only the current page is shown, the scroll-spy is gone, each page has its own title, back-to-top stays on the page
- Career: the elevator pitch video moves here from Welcome, as item 04 (Class 3: it belongs to the Career tab)
- Projects: the two invented placeholders (private 5G bench, digital communication chain) removed; BUT SAÉ 2.01 "small company network" added as a Class 4 case study (Packet Tracer figures, new functional diagram); an N7 project card to fill in, shown on the local preview only (`placeholder: true`)
- Projects: specialty set to Computer Science and Telecommunications (N7 FISA track); SAÉ 2.01 states that the ISP network was built too
- Case studies: a figure opens full size over the case study; a click outside the image, the close button or Esc returns to it (no more leaving the page)
- Career: the placeholder job ad is replaced by the real one chosen (Thales SIX GTS, Vélizy: integration / validation / deployment engineer, private 4G/LTE radio network), with its link, key requirements and a saved PDF copy (the online ad expires)
- UVP moved from Career to Welcome, under the lead (Class 1: the draft UVP lands in the Welcome tab and the pitch)
- Career reordered: 01 experience & education (with the LinkedIn profile), 02 job ad, CV & cover letter, 03 My Job Glasses, 04 elevator pitch; the "next steps" block is removed (they are said in the pitch)
- Career: the two My Job Glasses interviews are invented examples, so they are marked `placeholder: true` and hidden online (local preview only); while none is real, the block is left out and the pitch becomes item 03
- Projects: the specialty text no longer claims a satellite / non-terrestrial goal that was never stated
- Welcome: final UVP (EN + FR), written by the owner; the draft badge is removed
- Mobility: the three projects rewritten from the owner's choices (internal mobility in the Thales group): Rome (Thales Alenia Space, satellites / IRIS²), Montréal (cortAIx, AI), Singapore; Thales facts checked on thalesgroup.com
- Projects: the specialty text names the real mid-term goal, satellite and non-terrestrial networks (NTN)
- Welcome: new profile photo (crew-neck jumper, same as LinkedIn)
- Career: no Thales activity is described any more, only the skills learnt and used; the EDF entry uses the owner's wording (same as LinkedIn), without the name of an EDF internal tool
- Projects: the specialty text no longer describes the work at Thales
- Career: education dates aligned with LinkedIn (ENSEEIHT until Sept. 2029, BUT until Aug. 2026, INSA until July 2023)
- LinkedIn links open the profile in the site's language (`?locale=en_US` / `fr_FR`) instead of always in French
- Career: CV in English and French (one A4 page each, `assets/docs/CV_EN.pdf`, `CV_FR.pdf`), built from the portfolio content and tailored to the job ad; HTML sources and the WebKit renderer in `cv/`; no phone number or personal email
- Passions: three entries chosen by the owner, the same as the CV: sport (climbing, running, sailing), astrophotography, home automation; Formula 1 removed
- Career: cover letter in English and French (`Cover_letter_EN.pdf`, `Lettre_motivation_FR.pdf`), answering the job ad point by point, with the UVP and the portfolio's cellular-network idea (each step a cell, EDF → Thales a handover)
- Passions: the owner's own photos (sailing, Milky Way, night sky; resized, metadata and GPS removed) and real details (climbing around 6b, sailing, 10 km runs; Home Assistant and a Zigbee mesh at home); a card can show two photos side by side; draft badges removed
- CV: the job ad title as headline, key skills rewritten to match the ad's requirements, interests aligned with Passions; LinkedIn, portfolio and e-mail are clickable in the PDF (renderer keeps the links)
- Cover letter rewritten in paragraphs (no bullet points), each one answering a requirement of the ad; the cellular-network image removed
- Passions: a simple diagram for home automation (Home Assistant hub, Zigbee mesh, wall tablet), in the dark style of the other photos
- Career: My Job Glasses interviews on hold (waiting for the teacher's answer): the invented examples are no longer shown anywhere; the block shows an "Interviews pending" state
- Cover letter and CV summary refocused on the three-year Thales apprenticeship (same company, same field as the ad); EDF kept as the operator's background
- CV: languages one per line
- Cover letter written as if the three-year apprenticeship were complete (projection asked by the owner): graduate engineer, no date, no "same company" mention
- Cover letter: the UVP is no longer a separate block; it opens the first paragraph, word for word. The letter is now set in the final year, still an apprentice ("final-year engineering student… completing a three-year apprenticeship"), instead of after graduation
- Career: until the pitch video is online, the pitch block shows a player with a poster (photo, name, play button, 0:00 / 3:00 bar); a click says the video will be available very soon. With `pitch.youtubeId` set, the real YouTube player takes its place
- Career: draft badges removed from the job ad, the LinkedIn block and the Thales entry; LinkedIn becomes its own block (02), so Career has five numbered blocks
- PDFs (CV, cover letter, job ad) open in a viewer over the page instead of a new tab: the status line receives the document, then the page is revealed from top to bottom; plain link kept on browsers without a PDF viewer (most phones)
- Mobility: Singapore replaced by Madrid (Thales Alenia Space España, secure satellite communications, Spanish); Rome and Montréal validated
- Mobility: world map drawn as hexagonal cells, with Toulouse and the three destinations joined by radio links; a destination scrolls to its project and flashes it, hovering a project lights its cell
- Civic engagement: the three invented engagements replaced by the owner's real ones (Clean Walk in Toulouse with the AE, 3 Sept. 2026, 3 h, Photo7 photo credited; interactive play "Le Procès de King-Kong" on sexist and sexual violence, 31 Aug. 2026, 3 h, with an illustration); engagements first, the hours gauge last and smaller (40 h over the degree, not a goal on display)
- Projects: EDF apprenticeship project added (private LoRaWAN network on an industrial site: coverage studies, about 120 sensors, supervision), anonymised for a nuclear site (no building, layout, internal tool, supplier or safety detail), short layout, written as an apprentice's learning project (initiatives, regular coordination with the national project team), with a public photo of the plant (Nitot, CC BY-SA 3.0, credited under the cover); the unfinished N7 card moves to the end (local preview only)
- Case studies: the company or school (EDF, IUT de Blois) is named first in the side box
- Projects: the "this portfolio" card removed; three projects kept (EDF LoRaWAN, connected parking, SAÉ 2.01)
- Projects: the connected parking and SAÉ 2.01 case studies validated by the owner (draft badges removed)
- Projects: specialty text validated (draft badge removed)
- The specialty (Computer Science and Telecommunications) moves from Projects to Career, under the ENSEEIHT entry
- Career: first real My Job Glasses interview (Samuel Duran, DevSecOps engineer at Devoteam, on assignment at MACIF, named with his agreement, link to his profile); the invented examples are deleted; the second interview shows a pending card
- Profile: apprenticeship start date set to 7 Sept. 2026 (contract date)
- Welcome: the CV button removed (the CV is tailored to the job ad of the Career exercise)
- Welcome: the two short lines under the lead removed (they repeated the lead and the logos)
- Career: second My Job Glasses interview shown as scheduled (Ramesh, telecommunications validation lead at SNCF Réseau, Fri. 4 Dec. 2026, 14:00), with why I chose him; the write-up follows after the interview

## v1.0.0-beta.1 — 2026-11-28

First beta.

- Six tabs: Welcome, Projects, Career, Mobility, Passions, Civic Engagement
- Bilingual EN (default) / FR, light / dark theme with system detection
- Hash routing, project detail pages, 404 page
- GitHub Pages workflow
- Content is still draft text (marked `draft: true`)
