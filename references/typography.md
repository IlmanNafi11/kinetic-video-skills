# Typography

## Typefaces

- **Headlines**: a heavy condensed grotesque. Defaults in the template: Anton (Google Fonts, free). Acceptable substitutes: Archivo Black, Oswald ExtraBold, Bebas Neue for narrower settings. One headline face per series.
- **Labels and microtext**: a neutral grotesque (Inter or Archivo), caps, letter-spacing 0.18-0.35 em.
- **Contrast face** (MECHANISM scene only): a serif italic (Playfair Display Italic) mixed with the headline face on the curved text path. This pairing signals "diagram from an old book" and must appear only there.

## Scale (relative to frame height H at 1080x1920)

| Element | Size | Notes |
| --- | --- | --- |
| Hook title | 0.11-0.16 H per line | 1-2 words per line; bleeding off an edge is correct |
| Giant stat | 0.09-0.13 H | Accent A colour; the biggest thing in its scene |
| Rate text | 0.055-0.075 H | Duplicated top and bottom |
| Punchline (vertical) | 0.10-0.14 H | Rotated 90°, split into two columns |
| Labels | 0.016-0.022 H | Letter-spaced caps, off-white |
| Callout micro-labels | 0.013-0.016 H | Beside leader lines in DETAIL scene |
| HUD microtext | 0.010-0.013 H | Texture only, grey |
| Outro title | 0.10-0.15 H | Top word and bottom word framing the asset |

Anything the viewer must read must be at least ~0.03 H (about 3% of frame height) or it fails on a phone. Microtext below that size is exempt because it is texture, not content.

## Kinetic type patterns

1. **Scale slam**: headline scales from 0.6 to 1.0 in 6-8 frames with an ease-out-expo curve and a 2-frame overshoot to 1.04. Used in HOOK and OUTRO.
2. **Crop reveal**: a word slides in from behind the frame edge or from behind the hero asset (overflow hidden mask), so letters appear already cropped.
3. **Split-tone word**: one word set in two tones (off-white and grey) or split across two columns, e.g. `HEAD` grey + `ACHES` white. Keeps a long word readable at giant size.
4. **Text on a path**: the MECHANISM caption follows an arc around the diagram, mixing the headline face (caps) with serif italic for the verb phrase.
5. **Vertical type**: rotate the whole word block 90°. Use for the PUNCHLINE only; one vertical scene per video.
6. **Duplication**: the RATE line appears twice, top and bottom, mirroring around the subject. Both copies are content, not decoration.
7. **Number formatting**: thousands separators as in the source locale of the audience (`1,200` EN / `1.200` ID), unit attached smaller (`Gs`, `M`, `KM/H`) at ~55% of the number size, baseline aligned.

## Rules

- All caps for everything except the serif-italic phrase on the mechanism path.
- Tracking: headlines -0.01 to 0.01 em (tight), labels +0.2 em or more.
- Line height 0.92-1.0 on stacked headlines; stacked words should almost touch.
- Never centre body paragraphs; this format has no paragraphs. Every text element is a headline, a stat, a label, or microtext.
- Words per scene: maximum 8 readable words (excluding microtext). If a sentence is needed, the topic is wrong for this format.
