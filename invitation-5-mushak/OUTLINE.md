# Design 5 · Mushak brings the scroll: research + outline (v1)

**Pitch:** the guest opens the link at night outside a closed temple. They ring the bell, the doors open a crack, and Ganesha's mouse, Mushak, runs down the steps carrying a rolled scroll tied with red thread. Ganesha has seen the invitation first. Now it comes to you. The guest unties the thread and reads a long painted scroll, made the way Gujarati towns made real invitation scrolls 250 years ago.

Status: **approved and built 16 Dec 2026** (`index.html`, `invitation-single.html`, `image-prompts.md`) with the suggested answers: Ganesha shown as a sanctum glow plus one painted panel; Nirali & Harsh, Surat, 22–24 Jan 2027; one bell strike, no music; temple version first with the ghat version as a switch (`?scene=ghat`); "Whisper in Mushak's ear" kept.

---

## 0. No-match check against designs 1–4

I went through the code of all four earlier designs (`index.html`, `invitation-2-film`, `invitation-3-rajwada`, `invitation-4-storybook`). Everything in the left column was used before, so this design **does not use it**.

| Used before (design) | What design 5 does instead |
|---|---|
| Openers: envelope (1), develop the print (2), carved door (3), book cover (4) | **Temple bell → Mushak runs out → untie the thread.** The temple doors only open a crack as a light source. You never step through them, so it isn't the door opener from 3 |
| Long scrolling page (1, 2, 3), page turns (4) | **A real two-roller scroll.** The text sits between a top and bottom wooden roller. You drag the bottom roller down and the painting unrolls through a fixed window. The page itself never scrolls |
| Gold foil (1, 2), brass (3), silver ink (4) | **No metal finish at all.** In old Gujarati manuscripts painters used plain yellow pigment to stand in for gold. Here there's no yellow either: just flat mineral colours on handmade paper |
| Wax seal (1), bookplate (4) | The scroll is closed with a **mauli (red–yellow sacred thread) knot and a sprig of durva grass** |
| Mandala, kolam (1), Sanjhi paper-cut lace (4) | **Western Indian manuscript painting**: the old Gujarati style with flat colour, hard outlines and figures in sharp profile. Hand-drawn SVG, not paper-cut, not AI |
| Arched name plaque (1), cusped arch (3), stepwell gate (4) | **Rectangular scroll panels with painted border bands**, as on a real vijnaptipatra. No arches anywhere |
| Marigold, toran, diya, kalash, mandap, petals (1–3); kites, banana-leaf pillars, sparrows, parrot, elephant (4) | **New motif set: Mushak, modak, three-bladed durva, red hibiscus, temple bell, mauli thread, Nagara temple spire, river boats** (ghat variant) |
| Ganesh as a small blessing mark (1–3) | Ganesha is the reason for the whole design, so he does appear. But he's never a sticker in a corner: you see his glow in the sanctum, and one painted invocation panel. **Mushak is the character who moves** |
| Peacock (3), elephant (4) | Neither used |
| Background music + audio button (1, 2, 3), silent (4) | **One bell strike when you tap the bell** (a real recorded temple bell, ~1.5 s). No music, no audio button. *See decision 3: you may prefer it fully silent* |
| Countdown (2, 3), parallax (1, 3), photo gallery (3), film frames (2), venue photo (1–3) | None. No couple photo at all. The couple appear painted in the manuscript style on the scroll |
| RSVP (2, 3), Add to calendar (1, 2, 3), dress-code swatches (4), "Ask the family" page (4) | **"Whisper in Mushak's ear"**: the guest types a one-line blessing and Mushak carries it to the family on WhatsApp (see 2.5). Nothing else is added |
| Kankotri parents block (1, 2), tahuko (2), bookplate (4) | The family names go at the end of the scroll as the **signed list of senders**, the way real invitation scrolls ended (see 1.3) |
| Palettes: maroon / peach / cream / sindoor / marigold (1); bottle green / rani pink / haldi (2); chuna / indigo / sindoor / haldi / peacock teal (3); kraft / ivory / aasmani / pista / jamuni / coral / charcoal / silver (4) | **New palette, in 1.6.** Night kajal, temple basalt, lapis blue, oat handmade paper, durva olive, shadu clay, moon chalk, and hibiscus red as a small accent only |
| Fonts: Bodoni Moda, Cinzel, Cormorant, Spectral, Mulish, Mukta, Hind Vadodara, Rasa, Farsan, Noto Serif Gujarati, Tiro faces, Fraunces, Mogra, Yatra One, Anek | **Eczar, Martel, Shrikhand, Noto Sans Gujarati**: none used before |
| Language button (1–3), silk ribbons (4) | Three **stamped marks on the bottom temple step**: ગુ · हि · En |
| Amit & Ami, Rajkot; Devraj & Gauri, Rajkot, 13 Feb; Kavya & Dhruv, Vadodara, 4–6 Mar | Dummy data: **Nirali & Harsh, Surat, 22–24 January 2027**, the Gajjar & Trivedi families |

What's still shared, because every invite needs it: names, dates, venues, a Google Maps button, and a language switch.

---

## 1. Research findings

### 1.1 What the market does, and the gap
- Template sites sell many Ganesha video invites. They follow one formula: a glossy 3D Ganesha in a corner, marigold strings, a gold frame, particle shimmer, and a pink or maroon background ([Pikaaso examples: mandala and particle shimmer](https://pikaaso.com/video/smm/70227/), [gold frame](https://pikaaso.com/video/smm/205510/), [temple archway](https://pikaaso.com/video/smm/12762/), [marigold toran and elephants](https://pikaaso.com/video/smm/156808/)).
- In those, Ganesha is a **decoration**. Nothing happens because of him. The gap we fill is a **story**: Mushak is a messenger, the scroll is a real object you open, and the custom behind it is real (1.2).
- Note: my search turned up nothing specific for "invitemaker Mushak Raj". If you have the link to their top seller, send it and I'll check it against this outline so we don't copy it by accident.

### 1.2 The customs the story is built on
- **The first card goes to Ganesha.** Many Hindu families put the first invitation at Ganesha's feet or take it to his temple before anyone else gets one. At Trinetra Ganesh in Ranthambore, thousands of wedding cards arrive by post every year ([Outlook Traveller](https://www.outlooktraveller.com/experiences/places-of-interest/ganesh-chaturthi-2026-why-devotees-send-wedding-invitations-to-ranthambores-trinetra-ganesh-temple), [WeddingWire India](https://weddingwire.in/wedding-tips/marathi-wedding-card-matter--c1551), [Indian wedding card, Wikipedia](https://wikipedia.com/wiki/Indian_wedding_card)).
  → **Our twist:** the guest stands at the temple where the card was taken first, and Mushak brings it back out to them. The line on screen: *"Bappa read it first. Now it comes to you."*
- **Ganesh Sthapana** is the puja that opens many Gujarati weddings, so it's the first event on the scroll ([Pernia's wedding encyclopedia](https://www.perniaspopupshop.com/wedding-encyclopedia/haryana/ganesh-stapana)).
- **Whispering to the mouse.** At Siddhivinayak in Mumbai, devotees cover one of the stone mouse's ears and whisper a wish into the other, and the mouse carries it to Ganesha ([MetaFilter first-hand account](https://metafilter.com/84409/Ganesh-Chaturthi); [NPR on whispering to Ganesh](https://www.npr.org/2018/09/22/649837458/indians-are-partying-and-praying-for-elephant-headed-god-ganesh)). This is the source of the blessing feature in 2.5. The source is a first-hand account rather than a reference work, so the wording on screen stays gentle ("as at many Ganesh temples").
- **Opening with Ganesha** is the norm across Gujarati crafts too: Mata ni Pachedi cloths usually start with an image of Ganesha ([Google Arts & Culture](https://artsandculture.google.com/asset/mata-ni-pachedi-image-of-lord-ganesha-and-the-sun-god/VgHQ9kNu4ST4bQ)).

### 1.3 The scroll: the vijnaptipatra, Gujarat's own invitation scroll
This is the strongest find and the main reason the design won't look generic.
- A **vijnaptipatra** is a painted invitation letter on a long, narrow paper scroll. Communities in Gujarat and Rajasthan sent them in the 1600s–1800s to invite a revered monk to their town ([Art Gallery of South Australia](https://www.agsa.sa.gov.au/collection-publications/collection/works/invitation-letter-to-a-jain-monk-vijnaptipatra/26928/), [Art Gallery NSW](https://www.artgallery.nsw.gov.au/collection/works/285.2006/?tab=about), [NYPL](https://rp-digitalcollections.nypl.org/items/8a57da86-f35a-f180-e040-e00a18067e06), [Scroll.in](https://scroll.in/magazine/1091683/scroll_in)).
- **The shape fits a phone.** The Adelaide museum's scroll is from **Surat, 1795, 955 × 26 cm**: very long and very narrow. That's a portrait phone screen, unrolled.
- **The layout fits a wedding.** The pictures walk down the scroll through the town: auspicious symbols at the top, then streets, bazaars, processions and temples, and at the end the letter itself, **signed by the senders**. We do the same: invocation → couple → each function as a stop along the street → the Jaan as a painted procession → the families' signed list.
- **Care point:** these scrolls come from the Jain community. We borrow only the **format** (long painted invitation scroll walking through a town), not any Jain religious images. A Jain-family version could later be a separate template, done properly.

### 1.4 The painting style: Western Indian (Gujarati manuscript) painting
- This is the painting style of Gujarat's manuscripts from about the 12th to 16th century, under patrons such as the Chaulukya kings of Patan ([The Met, Heilbrunn Timeline](https://www.metmuseum.org/essays/jain-manuscript-painting)).
- What identifies it, and what we draw: **flat, saturated grounds; hard, confident outlines; figures in sharp profile with the far eye jutting out past the face; stiff, angular gestures; lapis blue as a precious colour; yellow standing in for gold.**
- Why this choice beats AI art: AI images of Hindu deities often come out with broken hands, extra fingers and wrongly joined trunks or tusks ([Adobe Firefly community report](https://community.adobe.com/t5/adobe-firefly-bugs/hindu-god-are-not-draw-properly-by-name-like-shree-ram-hanuman-lord-siva-etc/idi-p/13930627), [Kapwing on AI hands](https://www.kapwing.com/resources/ai-generated-images-explained/)). Elders spot a wrong Ganesha at once. So **Ganesha, Mushak, the couple and every scroll panel are hand-drawn SVG.** AI (Google Flow) makes only the two empty night backdrops, with no deity and no people in them.

### 1.5 Ganesha's symbols we use (and what each means)
| Symbol | Meaning in tradition | Where it appears |
|---|---|---|
| Mushak (mouse) | Ganesha's vahana; a small creature that gets through any gap: obstacles don't stop him | The messenger, all through |
| Modak | "Modakpriya": the sweet reward of effort | Mushak holds one at the end, his payment for the delivery |
| Durva, three blades | Favoured offering; overcoming obstacles, renewal | Tucked into the thread knot |
| Red hibiscus (jaswand / japa) | Ganesha's favourite flower | Small accents on the scroll border |
| Riddhi & Siddhi | Prosperity and fulfilment (traditions differ) | Optional line in the invocation panel |

Sources: [Sadhna.co](https://sadhna.co/blogs/festivals-and-events/lord-ganesha-meaning-symbolism-puja-guide), [Memeraki](https://www.memeraki.com/blogs/posts/ganesha-the-remover-of-obstacles-and-harbinger-of-good-fortune), [Free Press Journal on modak](https://www.freepressjournal.in/lifestyle/what-are-lord-ganeshas-favorite-foods-why-is-he-called-modakpriya). These are devotional rather than scholarly sources, so the meanings are kept to one plain line each.

### 1.6 Palette (none of these were used before)
| Name | Hex | Use | Nearest earlier colour, and why it's different |
|---|---|---|---|
| Kajal night | `#141218` | Sky, page background | 4's charcoal `#2d2b31` was grey and used for ink; this is a near-black night |
| Temple basalt | `#3B3940` | Temple stone, rollers' shadow | — |
| Lapis | `#2C47A3` | Scroll panel grounds, Ganesha's halo | 3's indigo `#1c2547` was a dark navy; this is bright mineral blue |
| Oat handmade paper | `#D9D2BF` | Scroll paper | Earlier creams were warm/peach; this is greyed, unbleached |
| Durva olive | `#5F7A2A` | Grass, borders | 4's pista was light; 2's bottle green was blue-green |
| Shadu clay | `#A88F73` | Mushak, roller wood | — |
| Moon chalk | `#EEF0F2` | Moon, line work on dark | Cool white, not ivory |
| Hibiscus | `#A50F2D` | **Accent only** (hibiscus, thread, small type) | Deeper and bluer than 1/3's sindoor; never used as a big area |

### 1.7 Fonts
| Use | Gujarati | Hindi / Sanskrit | English |
|---|---|---|---|
| Names, big titles | **Shrikhand**, based on hand-painted Gujarati street lettering ([designer's page](https://jonpinhorn.github.io/shrikhand)) | **Eczar** ([Google Fonts](https://fonts.google.com/specimen/Eczar/about)) | **Eczar** |
| Body | **Noto Sans Gujarati** ([Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+Gujarati/about)) | **Martel** | **Martel** |

I still need to confirm Shrikhand is served by Google Fonts. If it isn't, I'll self-host it, since it's under the Open Font License. I'll also check how it renders on a real Android phone.

### 1.8 The two backdrops
- **Temple at night (main):** a generic Gujarati Nagara-style temple: stone spire, closed carved wooden doors, a bell hung over the steps, moonlight. It's **not a copy of any real temple**, so no family or temple trust can object. (For reference I looked at Ganpatpura near Dholka, the best-known Ganesh temple near Ahmedabad: [Yatradham](https://yatradham.org/blog/ganpati-temple-timings-ganapatpura-koth-ganesh-mandir/).)
- **Varanasi ghats (variant):** night, wide stone ghat steps down to the river, moored wooden boats, the evening aarti **far away in the background** as small warm points ([Inditales on Dashashwamedh aarti](https://inditales.com/?p=175), [Varanasi Guru on boats at the aarti](https://www.varanasiguru.com/dashashwamedh-ghat-boat-booking/)). Mushak steps off a boat instead of running out of a temple. Everything else stays the same.

---

## 2. The experience, scene by scene (phone first, 375 × 812)

### Scene 0 · The temple at night (first frame of a reel)
- Full-screen backdrop: temple spire under a moon, closed doors, stone steps. Very little light.
- At the top, small and quiet: **॥ શ્રી ગણેશાય નમઃ ॥** (changes with the language).
- A dark iron temple **bell** on a rope hangs at the right. It's iron rather than brass, because brass belonged to design 3. One small line under it: **"Ring the bell"**.
- The language marks are stamped on the lowest step: **ગુ · हि · En**.

### Scene 1 · Mushak brings the scroll (about 5 s)
1. Tap the bell: it swings once (one bell strike, if you keep sound).
2. The doors open **a crack**. Warm light falls down the steps. Inside, only Ganesha's outline in the sanctum glow. He isn't shown in full here.
3. **Mushak** (drawn in the manuscript style, small and dignified, not a cartoon) scurries down the steps in short hops, a rolled scroll on his back tied with red-yellow mauli thread and a sprig of durva.
4. He sets the scroll down at the bottom of the screen, at your feet, and sits up.
5. The line appears: **"Bappa read it first. Now it comes to you."**

### Scene 2 · Untie the thread
- The knot is the only thing you can press. The label says **"Untie"**. A tap or a sideways swipe pulls the thread loose, and the durva sprig falls aside.
- The scroll stands up and fills the screen with a **wooden roller at the top and one at the bottom**.

### Scene 3 · The scroll (the main content)
You drag the bottom roller down (or swipe up) and the painting unrolls through the window between the rollers. A thin painted border band runs down both edges the whole way: hibiscus, durva and small bells, like the border of a real scroll.

Panels in order:
1. **Invocation:** Ganesha painted in the manuscript style on a lapis ground, Mushak at his feet. The shloka *Vakratunda Mahakaya…* in Devanagari, with a one-line meaning under it in the chosen language.
2. **The invitation:** *With Bappa's blessing, the Gajjar and Trivedi families invite you to the wedding of*
3. **The couple:** Nirali & Harsh painted in profile facing each other, she in a gharchola, he in a safo. Their names in large type. 22–24 January 2027 · Surat.
4. **The street of functions:** each function is a stop along a painted Surat street, as on a vijnaptipatra:
   | Function | What's painted at that stop |
   |---|---|
   | Ganesh Sthapana | a small shrine in a courtyard |
   | Mandvo Muhurat | a house front with the family planting the mandvo post |
   | Pithi | women around a low seat, a bowl of turmeric paste |
   | Garba Raas | a circle of dancers in a chowk under a moon |
   | Jaan | **the procession**: the groom on a horse, drummers, relatives walking, filling a long stretch of the scroll |
   | Hast Melap | two hands joined under a cloth, inside a sanctum frame |
   | Reception | a lit house with guests at the gate |

   Under every painting, always in the same place: **function name, date and time, venue, Directions button**, and an optional one-line note (e.g. "Lunch after the ceremony"). The events and their order come from the data block, so each family can change them.
5. **The senders' list:** as real scrolls ended with the senders' signatures, the scroll ends with the families' names under the heading **દર્શનાભિલાષી** (eager to see you) and **સ્વાગતોત્સુક** (waiting to welcome you): parents, grandparents, uncles, children's names (the "little ones" line Gujarati cards often have).

### 2.5 · Whisper in Mushak's ear
- After the senders' list, Mushak appears again with one ear turned towards you.
- **"Whisper your blessing in Mushak's ear. He'll carry it to the family."** One text box, with three ready-made blessings in the chosen language if the guest doesn't want to type.
- **Send** opens WhatsApp with the blessing pre-filled to the family's number. Mushak cups his ear and nods.
- This is a blessing, not an RSVP: no yes/no, no headcount.

### Scene 4 · Closing
- The scroll rolls itself back up. Mushak takes it, gets his modak, and hops back up the steps. The doors close and the light goes out, leaving only the moon over the spire.
- A small mark on the step: **"Open the scroll again"**.

### Across all scenes
- Language choice is remembered on the phone. `?lang=gu`, `?lang=hi`, `?lang=en` links let the family send elders a Gujarati link. Gujarati dates use Gujarati digits (૨૨ જાન્યુઆરી ૨૦૨૭).
- `?scene=ghat` switches to the Varanasi variant. It's set in the data block, so a customer gets one or the other.
- `?demo` for sales reels: rings the bell, unties the thread, unrolls the scroll at a steady pace and ends on the closed temple. Guests never see it.
- With reduced-motion settings, Mushak doesn't run: the scroll is simply there, already untied.

---

## 3. Build plan (only after you approve)
- Folder `invitation-5-mushak/` containing `index.html`, `images/`, `build-single.js`, `image-prompts.md`.
- One data block at the top holds every text in three languages, the event list and `scene: "temple" | "ghat"`. A new couple means editing only that block.
- Ganesha, Mushak, the couple, every street painting, the border band and the rollers are **hand-drawn SVG**, coloured from the palette.
- Target: under 1.5 MB, smooth in WhatsApp's in-app browser on a mid-range Android phone, tested at 375 × 812.

### Images to make in Google Flow (one download at a time)
| File | Shape | What |
|---|---|---|
| `temple-night.jpg` | 9:16 | Generic Gujarati Nagara temple at night, closed carved doors, empty steps, moon. **No deity, no people, no lamps in the foreground, no text** |
| `ghat-night.jpg` | 9:16 | Varanasi-style ghat steps at night, moored boats, aarti far in the background. No people close up, no text |
| `paper-oat.jpg` | 1:3 | Plain unbleached handmade paper texture for the scroll, nothing on it |
| `og-cover.jpg` | 1200×630 | A screenshot of Mushak with the scroll at the temple steps. Not generated |

---

## 4. Decisions for you
1. **How much of Ganesha to show?** My suggestion: only his glow in the sanctum at the start, plus one painted invocation panel on the scroll. The other option is a full painted Ganesha in the opening scene too.
2. **Dummy data:** Nirali & Harsh, the Gajjar & Trivedi families, Surat, 22–24 January 2027. OK? (Surat because the museum scroll we're modelling came from there.)
3. **Sound:** one temple-bell strike when the bell is tapped, or completely silent like design 4?
4. **Variant:** build the temple version first and the ghat version as a switch in the same file, or only the temple version for now?
5. **Blessing feature:** keep "Whisper in Mushak's ear" (WhatsApp blessing), or leave it out?
