# Assets: the hero must look like the subject

## The quality bar

The hero subject is photorealistic: real texture, real light, unmistakably itself, carrying its colour identity (a Red Bull car is navy/red/yellow, a mammoth is shaggy brown with ivory tusks). A flat silhouette is a diagram, never a hero. If the viewer cannot recognise the subject and its colours in the hook frame, the asset has failed, whatever the typography does.

## Producing the hero image

Generate the hero with an image model, or use a photograph:

1. **Prompt for compositing.** Full body, side profile, entire subject visible, photorealistic, sharp detail, no text, no watermark, wide composition filling the frame horizontally. Name the subject's defining features in the prompt (tusks, hump, livery colours, wing shape) so the generated subject matches the facts the scenes will claim.
2. **Generate on a dark background.** Ask for a pure solid very dark charcoal background, close to the scene ground (`#141A1C`). Edge contamination from a dark background is invisible on the dark scene; contamination from a white background shows as a light fringe around fur, hair and fine detail. Rim lighting in the prompt separates the subject from the dark ground and reads as studio light in the final frame.
3. **Cut out with AI matting, not colour keying.** Use a matting model (for example `rembg` with the `isnet-general-use` model and alpha matting enabled). Flood-fill or chroma keying leaves noise: light specks in fur fringe, floor patches between legs, halos on fine detail. Matting handles hair and fur strands properly.
4. **Clean the edge.** Despill semi-transparent edge pixels (unmultiply the background colour), remove remaining bright specks in the fringe, crop to content. Save as PNG into `public/` and place with Remotion `Img` + `staticFile`.
5. **Verify the cutout before building scenes.** Composite it on the scene background colour and inspect at 200% zoom, especially fur/hair fringe, gaps between legs, and the ground line. No light fringe, no background patches, no leftover floor. If the edge is dirty, regenerate or re-matte; do not ship a noisy cutout.
6. **Check the asset against the script.** Every part the tour will name must be present and correct in the image (ear size, wing shape, part proportions). A generated asset that contradicts a claimed fact gets regenerated or the claim changes.

Photographs follow the same path: user photos and openly licensed photos (Wikimedia Commons, museum collections; record licence and credit in `credits.md`, refuse non-free files) are matted, cleaned and verified the same way.

Generated imagery is illustration of a generic or extinct subject, never evidence: not for a real event, a real person, or a specific machine whose identity matters. A generated racing car that is not the named car fails the identity test; use a photograph or a livery-accurate illustration for named machines.

## Diagrams and code-drawn assets

Line-art diagrams (anatomy tour overlays, cross-sections, flow paths, layer stacks) are drawn in code over or instead of the hero: single-weight off-white strokes, labels with leader lines, one accent for the active part or path. Machines with a strong livery, maps, charts and cross-sections are drawn as detailed layered SVG in the subject's real colours with gradient shading and correct proportions.

## Preparation rules

- One hero asset per video, reused across chapters so the subject never changes mid-tour. Different crops and states derive from the same source.
- Macro detail: a real close crop of one part at 3-4x from the hero's highest-resolution source. Zooming until it is blurry is not a macro.
- Grade lightly (desaturate ~15%, deepen blacks) so the hero sits on the dark ground without losing its colours.
- File budget under ~10 MB total.
