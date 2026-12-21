# 怡君 10、11 號｜雨傘與袖口校正

- 工具：內建 image_gen。
- 選用圖：yijun_10_umbrella_gentle_v04.png、yijun_11_umbrella_regretful_v03.png。
- 修改：調整傘面與傘骨比例及對稱性、對齊傘頂與傘桿、移除傘頂灰色圓球、將黃花移回畫面左側靠近手腕的羅紋袖口。
- 保留：微笑及低落兩種表情、人物姿勢、日系漫畫與淡水彩風格、透明背景。
- 已更新 README、manifest.json、gallery.html 的選用圖；先前版本保留。

## 雨傘幾何校正提示詞

```text
Use case: precise-object-edit.
Edit the referenced yijun_10 half-body visual novel sprite. Correct ONLY the umbrella geometry. Keep woman, smiling face, head angle, hair, outfit, yellow cuff flower, jewelry, body, hand pose, and character scale exactly unchanged.
Replace the distorted lopsided canopy with a structurally correct ordinary adult rain umbrella. The canopy is a regular rotationally symmetric umbrella with equal-length ribs and equally sized panels. Depict it in a straight-on balanced perspective: mirror-symmetric dome structure about its own vertical shaft, apex and central runner/hub precisely on the same straight vertical axis as the existing pole in her hand. Smooth moderate dome height with plausible depth, evenly curved paired ribs, regular scalloped rim, no flattened stretched wings, no off-center hub, no sagging or uneven lobes. Keep original muted gray-blue canopy color and subtle watercolor manga finish.
IMPORTANT: The axis of symmetry is the umbrella SHAFT near the woman's right side, NOT the center of the image. The actual canopy must extend equally to either side of that shaft; because the shaft is offset within this portrait, it is completely acceptable and preferred for the umbrella sides and top to continue OUT OF FRAME. Do not squeeze, distort, shrink or shift the canopy merely to fit the whole umbrella in frame. Show a naturally sized umbrella (roughly 2.2 to 2.6 times adult shoulder width) comfortably above her head with clear headroom. Partial cropping of canopy at canvas top and sides is intended normal visual novel sprite composition. Keep the character fully readable from hair to waist, like the source.
Transparent PNG alpha outside the character and visible umbrella, no scene, no rain, no background rectangle, no text, no watermark. Keep original canvas aspect and same woman placement as closely as possible.
```

## 傘頂圓球移除提示詞

```text
Use case: precise-object-edit.
Edit this half-body visual novel sprite with an open gray-blue umbrella.
ONE SMALL CORRECTION ONLY: remove the protruding gray spherical ball/round finial at the VERY TOP of the canopy on the central umbrella axis. Replace that ball and its little stem with a smooth continuous gray-blue fabric dome contour. The canopy panels converge into a simple flat sewn fabric junction flush with the canopy surface. No ball, no knob, no bulb, no bead, no cap or ornament protruding above the umbrella. The umbrella top can be partially cropped at the upper canvas edge if useful, but do not crop or move the woman.
Preserve EVERYTHING ELSE exactly: the corrected symmetric dome and ribs, straight central shaft, umbrella handle, character identity, expression, eye direction, face, hair, pearl jewelry, cream cardigan, yellow flower, blouse, hands, half-body framing, scale and canvas aspect. Preserve fine Japanese manga linework and understated watercolor coloring, genuine transparent alpha background. Do not remove the normal small rib-tip fittings at the canopy lower rim or the functional runner below the fabric. Only remove the gray sphere at the TOP apex. No background, text or watermark.
```

## 10 號袖口最終校正提示詞

```text
Use case: precise-object-edit.
Image 1 is the EDIT TARGET: current umbrella half-body Chen Yi-jun sprite.
Image 2 is the ORIGINAL APPROVED v03 character: authoritative reference ONLY for the yellow embroidered flower's sleeve placement, small size and design.
Make these two small prop/costume corrections ONLY:
1. Remove any gray spherical ball/round finial at the very top apex of the umbrella. Its top silhouette must be a smooth continuous gray-blue fabric dome meeting in a simple flush seam, with no protruding ball/knob/stem.
2. Correct the yellow flower embroidery placement. It belongs on the actual knitted WRIST CUFF of the SAME anatomical sleeve as Image 2: the sleeve on the VIEWER'S LEFT, i.e. the woman's RIGHT forearm which is relaxed downward rather than gripping the umbrella. Place the small embroidery on the outer wrist cuff immediately proximal to the wrist/hand opening, conforming to the cuff's perspective. It must NOT float higher on the forearm, on the elbow, on the cardigan body, or on the other umbrella-gripping sleeve. Match Image 2's tiny yellow flower and green stem/leaves, proportionally scaled to the same cuff width. If needed shift the current misplaced flower along the sleeve to the true cuff by the wrist, and restore clean cream fabric at its former location. Exactly ONE small embroidered flower.
Preserve the woman's current pose and hands, face expression and gaze exactly, corrected symmetrical umbrella canopy, ribs, straight shaft and handle, chestnut hair, pearl jewelry, cream cardigan and blouse, framing, original figure scale and canvas. Only the tiny embroidery and umbrella apex may change. Same approved clean Japanese manga style with faint watercolor texture. Preserve genuine transparent alpha background; no backdrop, text or watermark.
In the edit target the flower currently sits ABOVE the ribbed cuff on the loose forearm fabric. Move it DOWN AND TO THE VIEWER'S RIGHT along that forearm, onto the ribbed cuff band immediately bordering the exposed wrist. Flower should be smaller and neatly contained INSIDE the cuff band as in Image 2, not above the band. Maintain the already smooth umbrella apex with no round ball.
```

## 11 號最終表情差分提示詞

```text
Use case: identity-preserve.
Image 1 is the PRIMARY EDIT TARGET and authoritative corrected umbrella sprite yijun_10 v04.
Image 2 is a FACIAL EXPRESSION reference only, yijun_11 v02.
Produce the remorseful expression variant by changing ONLY Image 1's eyebrows, eyelids, iris gaze and mouth to match Image 2's quiet downcast regret: eyes slightly lowered toward the side, inner brows gently raised, small closed downturned mouth, no smile or tears. Keep head angle, face shape and hair unchanged.
Everything outside face must remain EXACTLY Image 1: the corrected gray-blue symmetric umbrella, smooth fabric apex with NO gray ball or ornament, precise ribs and straight pole and handle, hands, cream cardigan, white blouse, pearls, and tiny yellow flower now correctly located INSIDE the ribbed wrist cuff on VIEWER'S LEFT. Do not move that flower above the cuff onto the forearm, do not change its size, do not restore the ball from Image 2. Use Image 2 for facial emotion ONLY.
Same original half-body framing and character placement, clean Japanese manga linework, faint watercolor color texture, true transparent alpha backdrop, no scene/text/watermark.
```

