# Tactile 3D Studio Art Direction (Gemini Nano Banana Blueprint)

Load this reference during **Build Mode Step 1** when generating showcase visuals with Antigravity's built-in Gemini Nano Banana (`image-generator`) tool so every image shares one physical studio world.

## Hard Asset Guardrails

- **Zero External Stock URLs:** Never link Unsplash, Pexels, or remote stock images.
- **Zero Hand-Coded Inline SVG Illustrations:** Never draw SVG diagrams, shapes, or artwork in JSX. Limit icons strictly to minimal `16px-20px` system UI icons (arrows, chevrons, close, check) from `lucide-react`.
- **Generate & Inspect First:** Create all required visuals in parallel before wiring UI sections, open every generated image directly to verify quality, and save locally under `public/images/<brand>/<slug>.png` for `next/image` (or framework-native local rendering).

## Five-Anchor Prompt Formula

Structure every prompt with five fixed anchors so parallel renders share identical studio lighting and materials:

1. **Camera & Framing:** `"Minimalist 3D studio photography"` or `"Minimalist 3D architectural diorama"` matched to container aspect ratio (`16:9` widescreen for hero and split stages; `4:3` or `3:2` for asymmetric bento frames).
2. **Physical Materials:** Matte white porcelain, brushed anodized aluminum, frosted translucent optical glass, pale sculpted stone or plaster, and matte dark charcoal slate for contrast.
3. **Single Surgical Accent:** Reference the exact brand accent hex once as a restrained physical detail (a precision sphere, a thin trajectory inlay, a base ring seam, or micro indicator dots) — never as glowing neon light.
4. **Studio Lighting & Backdrop:** `"Soft diffused natural gallery lighting, pure pale alabaster studio backdrop (#F0F2F5), serene luxury industrial design aesthetic, generous clean negative space"`.
5. **Hard Negative Guardrails:** Always terminate every prompt with `"zero text, no letters, no watermark, no neon glow"`.

## Pre-Code Visual Inspection Checklist

- Confirm zero unintended letters, numerals, or pseudo-logos appear on any surface.
- Confirm backdrop brightness and color temperature match across the entire set so tab crossfades look filmed on one stage.
- Confirm uncluttered negative space near corners where solid white overlays or interactive toggle switches sit.
