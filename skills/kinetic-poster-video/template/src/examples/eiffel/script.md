# Worked example script: The Eiffel Tower (history / engineering theme)

7 scenes, 313 frames at 30 fps = 10.4 s, 720x1280 draft.

| # | Beat | Big text | Label | Visual | Accent |
| --- | --- | --- | --- | --- | --- |
| 1 | HOOK | EIFFEL / TOWER | PARIS, 1889 | Tower silhouette slides in front of the title | none |
| 2 | STAT | 330 M | TALLEST ON EARTH FOR 41 YEARS | Tower right | red on number |
| 3 | MECHANISM | SHAPED *by the Wind* (on arc) | (on the arc) | Line-art tower, gold path traces the wind curve up the left profile | gold path only |
| 4 | PUNCHLINE | IT / GROWS (vertical) | 15 CM TALLER EVERY SUMMER | Tower peeks beside the words | none |
| 5 | RATE | 2,500,000 / RIVETS (duplicated) | (in the line) | Tower centre, rings from mid, glitch slice | red rings |
| 6 | DETAIL | 18,038 PIECES | One puzzle of iron | Macro push-in on the lattice, two callouts, red ring on a joint | red ring |
| 7 | OUTRO | PARIS'S / IRON LADY | (red rule) | Tower centred, settles clean | red rule |

## Fact sources (verify again before any real production)

- 330 m current height including antennas; tallest structure in the world from 1889 until the Chrysler Building in 1930 (41 years). Source: toureiffel.paris official facts.
- The curved profile was calculated so the wind's overturning moment is balanced by the tower's weight; Eiffel described the shape as dictated by wind. Source: Eiffel's own account, summarised on toureiffel.paris.
- Thermal expansion: the iron expands in summer heat and the tower grows by up to about 15 cm. Source: toureiffel.paris FAQ.
- 2,500,000 rivets and 18,038 prefabricated parts, assembled on site in 2 years, 2 months and 5 days. Source: toureiffel.paris official figures.

## Asset list

- Hero: photorealistic cutout (`public/eiffel.png`), generated on a dark background and AI-matted, reused across scenes; line outline only for the mechanism diagram.
- Diagram: line-art tower (`EiffelOutline`) plus gold profile path, scene 3.
- Macro: the same silhouette scaled 3.2x and cropped to the lattice, scene 6.
