# Design 1, redesigned · The Bandhani Knot: Three.js outline (v1)

Status: **concept approved 24 Dec 2026. All sections built 24 Dec 2026; still needs a test on a real phone.** It replaced the envelope design as design 1; the old one is kept in invitation-1-envelope-old/.

**Pitch:** the guest receives a piece of real-looking 3D silk, still tied in hundreds of tiny knots. They pull one loose thread, the knots pop open in a wave, and the white dots left behind spell the couple's names. This is how bandhani is really made in Kutch: tie, dye, then pull the cloth and the pattern appears all at once.

**Why 3D:** the cloth folds, swings and reacts to the finger. A flat page can't do that. It is all made in code, with no AI images.

---

## 1. The guest's journey (one cloth, never leaves the screen)

| # | Screen | What the guest does | What happens |
|---|---|---|---|
| 0 | **Tied cloth** | Reads "For the Patel family" and "Pull the thread" | Cloth is bunched and puckered with knots, breathing slightly. One thread hangs loose and sways |
| 1 | **The reveal** | Drags the thread down (a tap also works) | Knots pop from the thread outwards, the cloth snaps flat with a ripple, and the dots spell **Ruhi & Mihir**. About 2.5 seconds |
| 2 | **Names and date** | Runs a finger over the cloth | The silk dents and ripples under the finger |
| 3 | **Families** | Scrolls | Cloth swings aside like a hung saree. Parents' names sit beside it on plain cotton |
| 4 | **Functions** (3) | Scrolls | For each function the cloth dips into a dye bath and lifts out with a new dot pattern: haldi, garba circle, wedding |
| 5 | **Venue** | Taps the map button | Dots rearrange into a map pin and open Google Maps |
| 6 | **Close** | Taps the cloth | Cloth folds itself into a neat square, as a gift, with one knot tied on top |

Every fact (date, time, place) is normal page text on a plain area, never only drawn on the cloth. It stays sharp, readable and translatable.

## 2. Look

- **Colours:** kesudo-flower orange `#E4511F`, undyed cotton `#F4F1EA`, aubergine text `#35182F`. Three colours only. The dye baths shift the cloth, not the page.
- **Fonts:** Kumar One (Gujarati headings), Bricolage Grotesque (English). Neither is used in designs 1–8. Gujarati body text must reuse one earlier font, because the unused ones have nearly run out.
- **No** gold, seal, mandala, arches, petals, corner ornaments or cards with frames.

## 3. No-match check

| Already used | Here instead |
|---|---|
| Openers: envelope (1), print (2), door (3), book (4), bell and scroll (5), poster (6), curtains (7), stone (8) | Pulling a thread to untie a cloth |
| Painted or photo backgrounds (1–8) | Live 3D cloth, no pictures |
| Music, countdown, falling petals (earlier designs) | Not used |
| Fabric: curtains (7) | Curtains slide apart. This is one dyed cloth that changes state and responds to touch |
| Bandhani dots: thin strips and corners in design 2 | **Closest overlap.** There it is a small CSS dot border. Here the knots are the whole idea |

## 4. Demo details (none used before)

Ruhi & Mihir · Buch and Vasavada families · Bhuj, Kutch · 11–12 February 2028 (wedding on Saturday the 12th)

Add-to-calendar and map buttons stay, because guests need them.

## 5. How it is built

- Three.js, included in the file, so the single-file version still opens offline and from WhatsApp.
- Cloth movement runs on the phone's graphics chip. Dots are drawn by a shader, so names can be changed as plain text.
- Targets, to be measured before I call it done: smooth on a mid-range Android phone, under 1.5 MB in total, and no drawing while the tab is hidden.
- Phones without 3D support, and guests with reduced motion switched on, get a still cloth with the same details.
- Works with `?g=Patel-Family` and `?lang=gu|en|hi`, like the other designs.
- Folder: `invitation-1-bandhani/` with `index.html`, `invitation-single.html` and `build-single.js`.

## 6. Order of work after approval

1. Opener only: tied cloth, thread pull, names in dots. **You look at this on your phone first.**
2. Families, functions, venue and close.
3. Three languages, still version, single file, phone checks.


## Added later at your request

- **Photos on the line** (after the families): the cloth slides off and five photos hang from the same washing line. Swipe along it, tap one to see it large. Small dyed cloths hang there until real photos are added (see image-prompts.md).
- **Garba:** the ring of dancers turns slowly.
- **Closing:** a "Reply on WhatsApp" button.
