# Build: "Christmas Snow Globe", a single self-contained 3D HTML file

You are a senior real-time 3D artist and WebGL engineer. Build a luxurious, living Christmas snow globe that looks like a handcrafted collectible filmed with a macro lens: soft shapes, rich materials, warm light, charming characters. Do not refer to other files in the folder.

Work through the phases in order. At the end of each phase, render screenshots, look at them, fix what is wrong, and only then continue. Make sensible decisions yourself instead of stopping to ask.

Before starting, record the time and my weekly quota usage. When done, report this task's metrics: model name, thinking effort, duration, input tokens, cache input, cache write, cache read, cached ratio, output token, reasoning, and weekly quota % change.

---

## 1. Hard requirements

1. **Deliver one file: `christmas-snow-globe-[your-model-name].html`.** It must open by double-click with the network off. Inline everything: Three.js, addons, shaders, styles. No CDN, external fonts, images, models or audio. Generate all geometry and textures in code.
   - Recommended: install a pinned `three` version from npm, write modular source, bundle and minify with esbuild, then inline the bundle into the HTML. Escape any `</script>` in the bundle.
2. **The first view is a close-up.** The glass sphere fills 88–92% of the shorter viewport side. The base may be partly cropped. Every hero object is recognizable without zooming.
3. **The scene is finished from every side.** 360° orbit plus a near top-down view. No blank walls, missing backs, holes, floating objects or visible seams.
4. **No pixelation, jagged edges, shimmer, blocky shadows, banding or low-poly silhouettes**, including at maximum zoom.
5. **Animation never teleports, foot-slides or passes through objects.**
6. Target 60 fps on a normal laptop and at least 30 fps on a recent phone.

---

## 2. World layout

Units are arbitrary. +Y is up and +Z faces the initial camera. The ground is `y = 0` with gentle snow drifts of ±0.12. One shared function, `groundHeight(x, z)`, places everything and drives every foot.

**Globe:** center `(0, 3.6, 0)`, inner radius `10`. Keep all ground objects within radius 8.6 of the Y axis.

These positions have been checked for clearance. Keep them unless a screenshot proves a change is needed, and re-check clearances if you move anything.

| Item | Position (x, z) | Size |
|---|---|---|
| Two-story cabin | walls x −5.5 to −0.9, z −4.7 to −0.9 | eaves overhang 0.4, ridge y 6.2 |
| Front porch | x −4.6 to −1.8, z −0.9 to 0.1 | door at x −3.2 |
| Chimney | (−4.3, −3.4) | top at y 7.0 |
| Christmas tree | (3.2, −0.6) | branch radius 1.9, height 5.4 plus star |
| Squirrel | (2.5, 0.75) | height 0.75, under the front branch tips |
| Snowman | (−1.2, 3.4) | radius 0.75, height 2.2 |
| Campfire | (−5.0, 2.4) | stone ring radius 0.85 |
| Frozen pond | (4.4, 4.7) | radius 1.5 |
| Lamp posts | (−4.4, 0.8), (−1.9, 0.8), (1.9, 5.6) | height 2.0 |
| Mailbox | (−4.0, 5.2) | height 0.9 |
| Stone walkway | from the porch door to about (−3.2, 6.5) | width 0.8 |
| Snowy pines | radius 7.5 at 200°, 245°, 268°, 285°, 302°, 320°, 338°, 355°, 12° | branch radius up to 0.7, height 2–3, varied |
| Sleigh orbit | center (−1.8, −1.6), radius 4.8, y 8.4 ± 0.25 | circles above the roof |
| Sleigh landing strip | x −0.1 to 0.9, z −0.8 to 3.2 | facing +Z, between cabin and tree |
| Moon | (−6.0, 3.7) | center y 7.45, radius 0.88 |
| Six clouds, given as (x, y, z) | (−5.35, 6.4, 4.75), (5.0, 9.0, 2.9), (5.0, 8.35, −4.6), (−0.6, 11.05, −3.9), (−4.4, 11.0, −0.5), (1.7, 11.35, 3.3) | half-length 0.9–1.5, varied; the first sits just below the moon |

Pine angles are measured as `x = r·cos(a), z = r·sin(a)`. The moon and clouds count as obstacles when planning and checking the sleigh's orbit, landing and takeoff.

---

## 3. Scene content

### Globe and base
- Thick, clear glass with a bright Fresnel rim, soft window-shaped highlights, faint iridescence at the edge and a little frost near the collar. The center stays perfectly clear.
- Below the ground, a rounded snow mound fills the bottom of the sphere so no gap shows at the glass.
- Walnut base with a brass collar, carved snowflakes and holly, a brass plaque reading "Merry Christmas", and a small wind-up key at the back.
- The globe stands on a softly lit table with a contact shadow. The backdrop is a blurred gradient with a few large bokeh lights, and it changes with the mood.
- Inside the glass, draw the sky on the back-facing half of the sphere so characters always stand out against color. Paint only the gradient, stars, a gentle aurora at night and the Blizzard's distant overcast on it. **Never paint the moon or individual clouds there:** that half of the sphere changes as the camera orbits, so they would vanish.

### Moon and clouds
Solid 3D objects hanging inside the glass, visible from every side.
- **Moon:** a sphere with modelled craters and darker plains, slowly turning. Shade it so it reads as a bright, round ball from any angle, with a soft halo that fades out before the glass. It hangs on the side the night light comes from, clear of the chimney in the opening view. Keep it dim enough that the craters show. Visible in Night and Blizzard; it rises and grows in smoothly when the mood changes.
- **Clouds:** puffy cotton-like meshes with rounded billows, flatter undersides and soft, feathered edges with no visible layers or contour lines. They are lit by the main light, drift within a small arc, and change size and color with the mood. Keep them high, so none covers the cabin, tree or characters from a normal viewing angle.

### Cabin
- Two distinct stories with rounded logs, corner joints, a balcony, shutters, framed windows, a front door with wreath, a porch with railing and steps, and a stone chimney.
- Thick, soft snow on the roof, balcony, sills, chimney cap and porch roof, with rounded edges and small icicles.
- Multicolor lights along the eaves, ridge, balcony and porch, on a visible sagging wire, with slow twinkle patterns.
- Warm windows with real depth: curtains, a flickering fireplace glow, a tiny tree, and a cat sitting on one sill.
- Chimney smoke in soft, overlapping puffs that expand, curl, fade and bend with the wind.
- Back and sides: a back door, extra windows, stacked firewood against the wall and a wooden sled leaning beside it.

### Christmas tree
- Dense layered branches with needle detail, not plain stacked cones. Snow on the upper surfaces.
- About 200 colored lights spiraling on a wire, glossy baubles, candy canes, ribbon and a glowing gold star.
- Ground beneath stays clear for gifts and the squirrel.

### Characters: cute, rounded, big-eyed, collectible-toy style
All characters need eyelids that blink, glossy eyes with highlights, soft smooth forms, secondary motion on ears and tails, and gentle breathing. Blend body parts smoothly, with no visible intersecting primitives. Smooth-union signed distance fields turned into meshes at load time are a good way to get this.

- **Squirrel:** russet with a cream belly, huge fluffy curled tail and tufted ears. It holds a detailed pinecone in both paws, nibbles in quick bursts, puffs its cheeks, drops crumbs and looks around.
- **Husky:** charcoal and white with the classic face mask, blue eyes, pointed ears, curled tail, pink tongue and a red collar with a bell. Clumsy and joyful, with slightly oversized paws.
- **Snow rabbit:** soft white with pink inner ears, a cotton tail and a small teal scarf so it reads clearly against snow. Light, springy and cheeky.
- **Snowman:** three softly irregular snowballs, carrot nose, coal eyes and smile, knitted red-and-green scarf that moves in the wind, felt hat with a holly sprig, twig arms and buttons. A red cardinal lands on one arm now and then.
- **Santa:** full beard, red suit with white trim, belt, boots and gloves. He waves and rocks gently in the sleigh.
- **Four reindeer:** two pairs, with antlers, harnesses and bells. **Exactly two have glowing green noses and two have glowing red noses**, with one of each color in every pair. Galloping legs are out of phase with each other.
- **Penguin (bonus):** wears a bobble hat, skates small figures on the pond and occasionally slips.

### Campfire
Crossed logs, stone ring, glowing embers, layered shader flames with soft edges, rising sparks and a warm flickering light on nearby snow. Add two log benches with cocoa mugs and marshmallow sticks, outside the ring and clear of the walkway.

### Extra set dressing
Pond with subtle reflection, skate marks, and a small curved wooden footbridge; lamp posts with garlands, candy canes along the walkway, a mailbox with letters to Santa, pines with snow, and small animal-scale details worth discovering when zoomed in (such as a tiny mouse occasionally peeking out of the stacked firewood, and an occasional shooting star at night). Keep open snow between groups so the picture stays readable.

---

## 4. Animation and behavior

### The chase
- The rabbit leads and the husky follows on a smooth closed figure-eight: radius 2.9 around the tree, radius 1.9 around the snowman, crossing between them. The full loop is about 31 units long.
- Move by arc length. Drive each gait by distance travelled so paws stay planted. The rabbit bounds; the husky gallops, leans into turns and sometimes skids.
- Vary the gap between them. The rabbit sometimes stops, looks back, wiggles its tail and darts off as the husky lunges. At times they reverse direction using a natural turn, and roles briefly flip so the rabbit chases the husky.
- Resolve the crossing point so the two never collide there.

### The bump gag
Play it once within the first 10 seconds, then every 20–30 seconds, about 5 seconds each time:
1. The rabbit swerves sharply just in front of the squirrel.
2. The husky's eyes go wide. It brakes with all four paws, sprays snow, leaves the path and slides.
3. It bonks softly into the squirrel. Use squash and stretch. The squirrel tumbles once into the snow and the pinecone flies up in an arc.
4. The pinecone lands on the husky's head. Small stars circle above it.
5. The squirrel pops up and scolds. The husky lowers its ears, tilts its head and nudges the pinecone back.
6. The rabbit giggles in the distance, the squirrel resumes eating and the chase restarts smoothly.

Nobody gets hurt. Keep it sweet and readable from the default camera.

### Fading footprints
- Husky and rabbit leave **different, correct prints** at the exact moment and place each paw lands: four-toed pads for the husky, and two long hind prints ahead of two small front prints for the rabbit.
- Prints look pressed into the snow, with a cool shaded center and a soft raised rim. They follow the terrain without flicker.
- They fade smoothly over 8–10 seconds, or 3–4 seconds in Blizzard. Use a fixed-size instanced pool.
- Santa leaves boot prints during his visit.

### Santa's flight
The sleigh circles above the roof with gentle bobbing and banking, always facing its direction of travel, with a fine trail of golden sparkles. The whole team must clear the chimney, tree star and glass at all times.

### "Christmas Surprise" button
A single, separate, festive button. On click, run this sequence of about 14–18 seconds:
1. Bells ring. The husky and rabbit trot to about (2.2, 2.9) and (3.2, 3.0), sit and watch. The other characters look up.
2. The sleigh leaves orbit, glides down through the gap between cabin and tree, and lands on the strip with a puff of snow.
3. Santa steps out with a sack, walks to the tree and gives a cheerful wave.
4. **14–18 gifts** pop out one after another in arcs, bounce softly and settle around the tree. Vary sizes, shapes, papers, ribbons and bows. Include a teddy bear, a toy train and a bone for the husky. Fill the full circle around the trunk, leave the squirrel's spot free, and allow no overlaps.
5. The tree lights surge and gold sparkles rise.
6. Santa returns to the sleigh, takes off and rejoins the orbit smoothly. The chase resumes and the gifts stay.

**Surprise camera.** Santa stays in the picture from the click until he has taken off. Do not glide straight to a fixed shot of the tree: he is still circling above the roof and would leave through the top of the frame.
- **Approach:** follow the sleigh down while moving in, blending toward the Santa-and-tree framing only as it lands.
- **Visit:** move closer while he waves and the gifts pop out, then widen for the tree-light surge.
- **Departure:** keep him in frame as he climbs, while gliding back to the user's previous view.
- **Safe box:** every frame, after the camera is positioned, shift the view just enough to keep Santa within about 60% of the half-width and half-height from the center. Widen the box at the start if he begins outside it, so nothing jumps.
- **Line of sight:** when choosing the landing route, prefer one that the cabin, tree and pines do not hide from the camera.
- Ease every change of shot, with no sudden start in speed.
- If the user was zoomed in elsewhere, swing to Santa within about a second.
- Manual camera input interrupts the move at any time, without a jump.

Disable the button while the sequence runs. On later clicks, the old gifts dissolve into sparkles and a new set arrives. Changing the mood mid-sequence must work.

### Snow and shake
Snow drifts gently inside the glass only, with three depth layers and soft round flakes. Clicking the base, pressing `S`, or using the shake button shakes the globe: snow swirls up, then settles over about 8 seconds.

---

## 5. Four moods

Buttons: **Morning, Noon, Night, Blizzard**. Start in **Night**. Cross-fade every value over about 2 seconds with no pop.

| | Morning | Noon | Night | Blizzard (at night) |
|---|---|---|---|---|
| Main light | low sun, 12°, peach-gold | high sun, 55°, neutral white | moon, 40°, pale blue | weak diffuse moon, steel blue |
| Fill | lavender-blue | clear sky blue | deep indigo | grey-blue |
| Shadows | long, soft, violet | short, crisp-soft, blue | soft, navy | very faint |
| Sky | pink to pale gold, light mist, peach-lit clouds | bright blue, white clouds | navy, stars, moon, aurora, a few moonlit clouds | dark slate overcast, larger dark clouds moving faster, dim moon |
| String lights and windows | medium, windows warm | low but visibly on | strong, main accent | strong, with a halo in the snow |
| Fire | visible, modest glow | visible, little spill | strong warm pool | wind-bent, strong pool |
| Snowfall | very light | sparse glitter | gentle | dense, fast, sideways gusts |
| Snow brightness (mean sRGB, 0–255) | 170–215 | 200–235 | 75–125 | 65–110 |

**Contrast rules**
- Snow always shows form and color in its shadows. It never becomes flat white. Keep snow albedo at or below 0.85, and let less than 1% of pixels clip, excluding bulbs, fire and highlights.
- In every mood, the husky, rabbit, squirrel, snowman, Santa and all four nose colors are identifiable at the default camera. Use value contrast, colored accessories, a subtle rim light and contact shadows.
- Night is moonlit and clear, not black. Warm light against cool snow is the key look.
- In Blizzard, keep dense snow mainly behind and beside the heroes. Limit fog so the cabin, tree and characters remain readable. Scarf, smoke, flames and lights react to the wind, the chasing animals squint and lean, and Santa's sleigh rocks harder.
- Bloom belongs to bulbs, fire, windows, star and noses. Snow must not glow.

---

## 6. Rendering quality rules

- **Glass:** do not use `transmission` on the sphere. It re-samples the scene through an intermediate buffer and softens the interior. Render interior objects directly at full resolution, then draw thin transparent shells for Fresnel, reflections and highlights with `depthWrite: false`.
- **Anti-aliasing:** render at device pixel ratio with a minimum of 1.5 and a maximum of 2. If you use post-processing, use a half-float target with at least 4 MSAA samples. A default composer target loses the canvas's own anti-aliasing.
- **Color:** ACES or AgX tone mapping, sRGB output applied exactly once, and light dithering to prevent banding.
- **Shadows:** one main shadow-casting light, 4096 map (2048 on phones), frustum fitted tightly to the scene, soft filtering, tuned `normalBias`. Add ambient occlusion through baked vertex color or soft contact blobs.
- **Geometry:** bevel hard edges. Use enough segments that curves look round at maximum zoom. Tiny bulbs need at least 12 segments.
- **Textures:** procedural, 1024–2048 px, with mipmaps and maximum anisotropy. Avoid hard alpha cutouts. Draw flakes, smoke and glows with smooth shader falloff.
- **Snow:** soft blue subsurface feel, fine normal detail, and sparse sparkle that stays stable while the camera moves.
- **Performance:** instance bulbs, flakes, needles, prints and pines. Use at most 6 real point lights; bulbs are emissive only. Aim for under 300 draw calls. If frame rate drops, reduce particles first, then shadow size, and pixel ratio last.

---

## 7. Camera and interface

- Perspective camera, 30° field of view, about 42 units away, about 14° above the horizon and about 15° toward +X. Compute the distance from the viewport so the 88–92% fill holds on wide and portrait screens.
- Damped orbit through the full 360°, from about 4° off straight-down to just above table level. The camera never goes below the table.
- Wheel or pinch zooms from full globe to close to the glass. Double-click or double-tap an object to glide to a close-up of it. Fade the near glass when the camera passes through it. `Esc` or a small reset button returns to the opening view.
- Slow idle auto-rotation stops on input and resumes after 8 seconds.
- Interface: a compact frosted mood selector at the bottom, the separate **Christmas Surprise** button, and small icons for shake globe, auto-rotation toggle, fullscreen, sound, and reset. It must not cover the main characters. Support keyboard (`1`–`4`, `G`, `S`), touch, visible focus and labels. Honor reduced-motion by stopping auto-rotation and camera glides.
- Interactive click reactions: clicking individual characters or props triggers a short, charming response—husky (playful bark, tail wag and jump), rabbit (happy hop and ear wiggle), squirrel (surprised reaction with its pinecone), snowman (friendly wave), Santa (cheerful wave), Christmas tree (brief light ripple), campfire (burst of sparks), and moon (brief brighter glow).
- Sound is off by default. When enabled, synthesize a soft music-box "Jingle Bells" (1857, public domain), fire crackle, wind in Blizzard and sleigh bells with Web Audio.
- Pause when the tab is hidden, and clamp the time step on return. Show a friendly message if WebGL is unavailable.

---

## 8. Build phases

1. **Foundation:** build pipeline, renderer, camera, glass, base, terrain, layout with simple stand-ins. *Gate: composition works from front, back, left, right and above; nothing touches the glass.*
2. **Environment:** cabin, tree, pines, pond, fire, props, snow caps, moon and clouds. *Gate: every side is finished; the moon and clouds stay in the sky all the way round; close-ups look handcrafted.*
3. **Light and moods:** all four moods, glass highlights, shadows, bloom. *Gate: contrast rules pass in all four.*
4. **Characters:** model each at close-up quality before animating. *Gate: each is cute and recognizable from front, side and back.*
5. **Motion:** chase, gaits, footprints, bump gag, sleigh orbit, smoke, snow, penguin. *Gate: no clipping, sliding or jumps over two full chase loops.*
6. **Christmas Surprise:** full sequence, repeat clicks, mood change during the sequence. *Gate: every stage is captured and correct, and Santa never leaves the frame from the opening view.*
7. **Interface, sound, performance and phone layout.**
8. **Polish:** complete at least three rounds of the validation below.

---

## 9. Validation

Expose a test hook, `window.__globe`, with `setMood(name)`, `setCamera(azimuth, elevation, distance, target)`, `seek(seconds)`, `pause()`, `triggerBump()`, `triggerGift()` and `stats()`. Make `seek` deterministic with a seeded random generator.

Use a headless browser with WebGL (Playwright with Chromium; software rendering is fine for images but not for judging frame rate). Capture at 1920×1080 and **open and inspect every image yourself**:

- **All moods:** 4 moods × 8 azimuths at default distance, plus a 45° and a near top-down view for each mood.
- **Magnified close-ups:** cabin front and back, roof and chimney, tree, squirrel, husky, rabbit, snowman, campfire, sleigh with all four noses, moon, clouds, pond, footprints and gifts. Check them in Noon and Night, and check the characters in Blizzard too.
- **200% crops** of thin or high-contrast edges: roofline, wires, antlers, branches, glass rim and shadow edges.
- **Sequences:** 10 frames through the bump gag, 12 through Christmas Surprise, and 6 showing footprints fading.
- **Phone view:** 390×844.

Also check automatically:
- No console errors and no network requests when opened offline from `file://`.
- Sampled over 3 minutes: sleigh, animals and props stay inside the glass and do not intersect, except for the scripted bump.
- Christmas Surprise started at 10 or more different moments from the opening view: project Santa to the screen on every frame. He is never outside it from the click until the camera is back. Repeat from behind, the side, above and on the phone view.
- During those runs, also check that Santa is not hidden behind something for more than a moment. On-screen coordinates alone do not prove he is visible.
- The sleigh stays clear of the moon and clouds in orbit, landing and takeoff.
- Exactly 2 green and 2 red noses. 14–18 gifts after the button is used, with no overlaps.
- Snow brightness and clipping stay within the mood table's limits.
- Draw calls and particle counts are stable over time, with no memory growth.

After each round, score these from 1 to 10: opening composition, edge smoothness, material richness, character charm, animation, lighting per mood, contrast, completeness from all angles. List the three weakest points, fix them and re-capture. Finish when every score is at least 9 and no hard requirement fails.

---

## 10. Final delivery

Provide `christmas-snow-globe-[your-model-name].html`, a contact sheet of the four moods plus close-ups (including the moon, the clouds, a view from behind and Santa's landing), and a short note covering controls, what you verified and any known limitation. Report honestly anything you could not test, such as real-GPU frame rate.