# Design 4 · Pop-up Storybook Palace: research + outline (v2)

**Pitch:** send one link and every guest question is answered. A cloth-bound book opens on the phone, a paper palace pops up with the couple inside, and each function after that is its own pop-up gate with the time, a map button and the dress code. The whole book switches between ગુજરાતી, हिन्दी and English.

Status: **approved 16 Dec 2026 and built** (`index.html`, `invitation-single.html`, `image-prompts.md`).

---

## 0. No-match check against designs 1–3

I went through the code of all three earlier designs (`index.html`, `invitation-2-film`, `invitation-3-rajwada`). Every item below was in an earlier design, so this outline **does not use it**.

| Used before (design) | What design 4 does instead |
|---|---|
| Envelope opener (1), carved door opener (3), "develop the print" opener (2) | Book cover that you turn |
| Long scrolling page (1, 2, 3) | Separate pages you turn one at a time, no scrolling |
| Gold foil (1, 2), brass (3) | **No gold at all.** Blind-debossed cover, thread stitching, silver ink |
| Wax seal (1) | No seal. The book closes onto a bookplate |
| Mandala (1), kolam (1) | Not used |
| Cusped Rajput arch, arched photo frames (3); arched name plaque (1) | **Gujarati stepwell (vav) gate**: a straight frame with a stepped, corbelled top and carved brackets, after Adalaj and Rani ki Vav |
| Jharokhas, chhatris, haveli, peacocks (3) | Palace made of lace-cut paper with Solanki temple-style spires and stepwell galleries. Elephant and parrot (popat), no peacock |
| Marigold, toran, diya, kalash, Ganesh, mandap, petals (1, 2, 3) | None of these as motifs. The new set is banana-leaf pillars, kites, a joined-hands thread knot, dandiya, sparrows, moon and stars |
| Background music and audio button (1, 2, 3) | **No sound.** The link stays silent, and you add music when you edit the reel |
| Countdown (2, 3) | Not used |
| Scroll parallax (1, 3) | Not used. The depth comes from the pop-up layers |
| Photo gallery (3), film frames (2), big venue photo (1, 2, 3) | No gallery and no venue photo. The couple appears as a paper-cut silhouette, and one real photo is pasted on the endpaper |
| RSVP form or button (2, 3), "Add to calendar" (1, 2, 3) | Removed (your decision, 16 Dec). Replaced by an "Ask the family" page with the coordinators' call and WhatsApp buttons |
| Tahuko (2), kankotri parents block (1, 2) | Family names go on an *Ex libris*-style **bookplate** inside the back cover |
| Palettes: maroon/peach/cream/sindoor/marigold (1); bottle green/rani pink/haldi (2); chuna/indigo/sindoor/haldi/peacock teal (3) | **New palette:** kraft brown, ivory paper, aasmani sky blue, pista green, jamuni lilac, coral, charcoal ink, silver |
| Fonts: Bodoni Moda, Cinzel, Cormorant, Spectral, Mulish, Mukta, Hind Vadodara, Rasa, Farsan, Noto Serif Gujarati, all Tiro faces | **Fraunces, Mogra, Yatra One, Anek (Latin / Gujarati / Devanagari)**: none used before |
| Rajkot, 13 Feb 2027, Amit & Ami, Devraj & Gauri | Dummy data: **Kavya & Dhruv, Vadodara, 4–6 March 2027** |
| Language button (1, 2, 3) | The switch is needed, but it is shown as **three silk bookmark ribbons** hanging from the book |

The only things shared with earlier designs are functions every invite needs: the language switch, the Google Maps link, and the names, dates and venues.

---

## 1. Research findings

### 1.1 How real pop-up books work, and what we copy
- Real pop-ups use two main mechanisms ([O'Rourke, *Pop-Up Geometry*](https://richardhammack.github.io/reprints/Pop-UpGeometryHorizons.pdf); [Georgia Tech, paper engineering](https://paper.gatech.edu/index.php/kinetic-joy/physics-paper-engineering)):
  - **Parallel fold:** layers stand up parallel to the spine, like stage flats. We use it for the palace layers.
  - **V-fold:** three creases meet at one point on the spine, so a piece swings up at an angle. We use it for the elephant and the parrot.
- What makes paper look real on screen: hard **cast shadows between layers**, a visible **white paper edge** on each cut, slight **overshoot and settle** when a layer stands up, and layers rising **one after another** instead of all together.

### 1.2 How the web version works
- The standard method is CSS 3D: put `perspective` on the book, `transform-style: preserve-3d` on the spread, and rotate each layer with `rotateX` about its bottom edge, from flat (0°) to standing ([DEV: 3D opening book](https://dev.to/jsha/css-perspective-and-opening-book-as-in-3d-3985), [DEV: animated 3D book](https://dev.to/scastiel/create-an-animated-3d-book-in-css-step-by-step-26ic), [Besthub: pop-up effects](https://www.besthub.dev/articles/master-css3-3d-transforms-flip-cards-book-turning-pop-up-effects-ee93a4e6524d)). It needs no library, so it stays light for WhatsApp's in-app browser.
- **The book is hinged at the top, like a desk calendar.** A book that opens sideways is too wide for a portrait phone. With a top hinge, the cover flips up, the back page stands upright as the backdrop and the front page lies flat as the floor. That fills a 9:16 screen, and it's how a pop-up looks when you hold it up in front of you.
- **The paper layers are SVG, not images.** They stay sharp at any size, weigh very little and can be recoloured for each couple.
- With reduced-motion settings or on old phones, the layers simply appear standing up. Nothing breaks.

### 1.3 Visual source: Sanjhi paper-cutting
- Sanjhi is a GI-tagged stencil paper-cutting craft from Mathura–Vrindavan. It is cut with small scissors as one unbroken sheet ([Handicrafts portal](https://handicrafts.gov.in/crafts/All_Crafts/Craft_Categories/Paper/Paper_Crafts/Sanjhi_Art/SanjhiArtWebPage.html), [Outlook Traveller](https://www.outlooktraveller.com/experiences/heritage/all-about-sanjhi-the-gi-tagged-paper-cutting-art-from-braj), [Google Arts & Culture](https://artsandculture.google.com/asset/sanjhi-hand-cut-paper-craft/iwHbESxjuukWXw)).
- Every pop-up layer is drawn as a fine lace-cut stencil, so light shows through the jaali holes and casts patterned shadows on the layer behind it. None of the earlier designs has that effect.
- The architecture is **Gujarati, not Rajasthani**: stepwell galleries and Solanki temple spires.

### 1.4 Gujarati wedding content
- Usual events: Mandvo Muhurat, Pithi, Garba / Raas, Jaan and Hast Melap / Pheras, Reception. The order varies by family, so the book follows whatever order the data gives ([WeddingSutra](https://www.weddingsutra.com/planning/wedding-tradition-series-explore-customs-colors-of-gorgeous-gujarati-nuptials/), [WeddingWire India](https://www.weddingwire.in/wedding-tips/gujarati-wedding--c1225), [Aza guide](https://www.azafashions.com/blog/gujarat-wedding-ceremonies-traditions-rituals-complete-guide-2026/)).
- Usual dress codes: Pithi in yellow and white; Garba in chaniya choli and kediyu, or kurta; wedding in festive traditional wear. **None of the earlier designs had dress codes, so this is new.**

### 1.5 Maps
- Each Directions button uses `https://www.google.com/maps/dir/?api=1&destination=…`. It opens the Maps app with the route ready and needs no API key ([Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)).

### 1.6 Fonts
| Use | Gujarati | Hindi | English |
|---|---|---|---|
| Display | **Mogra** ([Google Fonts](https://fonts.google.com/specimen/Mogra/about)) | **Yatra One** | **Fraunces** |
| Body | **Anek Gujarati** | **Anek Devanagari** | **Anek Latin** |

The Anek family matches across all three scripts, so the layout doesn't jump when the language changes. I'll check Mogra and Yatra One on a real Android phone first.

---

## 2. The experience, page by page (phone first)

### Page 0 · The closed book (first frame of the video)
- An aasmani-blue linen book lies on plain kraft paper, seen from slightly above.
- The cover has a **blind-debossed** Sanjhi frame pressed into the cloth, with no ink. The initials **K & D** are stitched in ivory thread, under a small line: *a story in 5 chapters*.
- **Three silk bookmark ribbons** in pista, lilac and coral hang from the bottom: **ગુજરાતી · हिन्दी · English**. Tapping one picks the language.
- The bottom corner of the cover curls up slightly, as if inviting a turn. The label says **"Turn the cover"**. Swiping up or tapping opens it.

### Page 1 · The palace pops up (the "wow" moment, about 4 s)
1. The cover flips up and away.
2. The layers rise one by one, from back to front:
   1. silver-ink night sky with a cut-out moon and stars
   2. lace-cut palace back wall with stepwell galleries
   3. Solanki-style spires
   4. **the main stepwell gate, with the couple as a paper-cut silhouette** (he offers her a kite string)
   5. V-fold elephant on the left and parrot on the right swinging in
   6. a front row of banana-leaf pillars and a little paper garden
3. Then the text appears on the floor page as if printed by a hand stamp: *The Mehta & Desai families invite you to the wedding of* **Kavya & Dhruv** · 4–6 March 2027 · Vadodara.

### Page 2 · Contents ("Chapters")
- A storybook contents page. Each function is a chapter with its date and a tiny cut-paper icon. Tapping a chapter jumps straight to it.
- One glance shows the whole wedding.

### Pages 3–7 · One pop-up gate per function
Each page turn (swipe up, or tap the page corner) flips the backdrop and **a new stepwell gate pops up in its own paper colour**:

| Chapter | Paper colour | Cut-paper motif |
|---|---|---|
| Mandvo Muhurat | pista green | banana-leaf pillars, a pair of parrots |
| Pithi | coral | sparrows splashing in a bowl, turmeric roots |
| Garba Raas | jamuni lilac | dandiya pair, swirling chaniya skirt |
| Jaan & Hast Melap | aasmani blue | two hands joined by a knotted cotton thread |
| Reception | charcoal + silver | moon, stars and a string of paper kites |

Inside every gate, always in the same place:
- **Function name**
- **Date and time**
- **Venue name** and a **Directions** button
- **Dress code**: one short line plus **2–3 fabric swatches with pinked (zig-zag) edges**, e.g. "Yellow & white · clothes you don't mind getting haldi on"
- An optional one-line note, e.g. "Lunch after the ceremony"

### Page 8 · Ask the family
- A cut-paper sheet with 2–3 family coordinators, each with **Call** and **WhatsApp** buttons
- Parking, stay and travel tips
- Small FAQ notes tucked into paper pockets: Are kids welcome? Gifts? Is there a livestream?

### Page 9 · Bookplate and closing
- The palace folds flat and the book turns to its back endpaper.
- An *Ex libris*-style bookplate says *This story belongs to* the Mehta & Desai families, with parents' and grandparents' names.
- The couple's **one real photo** is pasted beside it with paper photo corners.
- A small ribbon says **"Read again"**.

### Things that run across all pages
- The language ribbon is on every page. The choice is remembered on that phone, and links like `?lang=gu`, `?lang=hi` and `?lang=en` let the family send elders a Gujarati link.
- Gujarati dates use Gujarati digits (૪ માર્ચ); Hindi dates use Hindi month names.
- **`?demo` link for sales reels:** it opens the book by itself, turns each page at a steady pace and ends on the bookplate. It's silent, so you add the music in your edit.

---

## 3. Build plan (only after you approve)
- Folder `invitation-4-storybook/` containing `index.html`, `images/`, `build-single.js` and `image-prompts.md`
- One data block at the top holds every text in three languages. Making a new couple's invite means editing only this block.
- Every Sanjhi layer and motif is a hand-built SVG, coloured from the palette.
- Target: under 1.5 MB, smooth in WhatsApp's browser on a mid-range Android phone, tested at 375×812.

### Images to make in Google Flow (one download at a time)
| File | Shape | What |
|---|---|---|
| `cover-linen.jpg` | 3:4 | Close-up texture of plain aasmani-blue bookcloth |
| `kraft.jpg` | 9:16 | Plain kraft paper surface, soft daylight, nothing on it |
| `couple.jpg` | 4:5 | One candid couple photo for the endpaper (the customer's own photo replaces it) |
| `og-cover.jpg` | 1200×630 | Screenshot of the open book with the palace up, not generated |

---

## 4. Decisions for you
1. **Approve the top-hinged (calendar-style) book** for phones?
2. **Dummy data:** Kavya & Dhruv, Vadodara, 4–6 March 2027. OK?
3. ~~"Add to calendar" and RSVP~~ **Decided (16 Dec 2026): kept out.**
