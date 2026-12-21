# 怡君 10、11 號｜參考圖雨傘合成與傘面直線移除

- 工具：內建 image_gen。
- 使用者參考：magnific_yijun-10-umbrella-gentle-v04_79kPsIlJAL.png。
- 選用圖：yijun_10_umbrella_gentle_v08.png、yijun_11_umbrella_regretful_v05.png。
- 尺寸：兩張皆 1254 × 1254，含透明 Alpha。
- 以參考圖的自然傘面比例及直式握把為準重新合成，並移除傘面中央從頂端通往前緣、與傘柄平行的直線。實際傘桿、其他彎曲傘骨線與兩種表情保留。
- 已同步更新 README、manifest.json、gallery.html；先前版本保留。

## 參考圖合成提示詞

```text
Use case: compositing.
Edit the user's supplied corrected Chen Yi-jun umbrella reference image into a coherent polished visual-novel character sprite. Treat THIS IMAGE as authoritative for the umbrella design, canopy proportion, short external top ferrule, straight cylindrical handle and grip, head-to-canopy spacing, character proportions and overall composition. The straight handle shown here is intentional: retain it; do NOT add a J hook.
Primary task: re-integrate/refine the umbrella so it looks like one naturally constructed umbrella held by this woman. Maintain a normal regular dome canopy with natural curved cloth panels, evenly spaced consistent ribs and scalloped edge, physically plausible interior ribs converging at the runner, coherent mild front/underside perspective, matching fabric tension and shading. Canopy apex, thin pointed external ferrule, runner, pole and cylindrical grip lie on one straight vertical axis. Short external tip above the fabric surface; no sphere. Hand wraps around handle naturally without a disconnected joint or a shifted shaft. Keep the reference gray-blue material and restrained soft watercolor treatment; blend all umbrella edges, seams, ribs and metal highlights into the same clean manga illustration quality. Do not exaggerate the umbrella width or force the whole canopy into the frame; natural partial edge cropping is allowed if needed.
Preserve the supplied woman's identity and gentle smile, face angle, eyes, long chestnut hair, pearl jewelry, cream cardigan, white blouse, relaxed other hand and tiny yellow embroidery INSIDE the viewer-left ribbed wrist cuff. Preserve her original figure scale, pose, framing and colors. Clean Japanese manga/anime half-body sprite with very subtle watercolor texture, same as input. One figure only. Genuine transparent alpha outside figure and umbrella; no black/white rectangle or scene, no rain, no text/watermark.
```

## 傘面直線移除提示詞

```text
Use case: precise-object-edit.
Edit this image with ONE extremely localized correction ONLY.
REMOVE the thin nearly vertical dark LINE drawn ON THE OUTER GRAY-BLUE CANOPY FABRIC directly ABOVE the umbrella shaft. It runs from the umbrella apex at the base of the external top tip down across the light upper canopy panel to the front fabric rim. This is the central straight panel seam aligned parallel to the handle. Erase ONLY this line and restore continuous matching gray-blue fabric color and subtle watercolor texture in its place. The middle front canopy area should be one uninterrupted fabric surface without this straight vertical stroke. Keep the other CURVED diagonal panel/rib lines.
CRITICAL: Do not erase or change the actual metal pole BELOW the fabric rim, the runner hub, external pointed umbrella tip ABOVE the canopy, or cylindrical grip in her hand. These remain fully intact. Do not alter any other part: preserve umbrella dome silhouette and ribs, all geometry and proportions, figure, gentle smile, eyes, hair, clothing, tiny yellow wrist-cuff flower, hands, jewelry, colors, texture, original canvas size, scale and framing. Transparent PNG alpha preserved, no backdrop, no text/watermark.
```

## 低落表情差分提示詞

```text
Use case: identity-preserve.
Image 1 is the PRIMARY edit target, latest reference-based yijun_10 natural umbrella sprite with the central straight line on the upper canopy REMOVED.
Image 2 is reference ONLY for yijun_11's subdued remorseful facial expression.
Change ONLY Image 1's facial expression to quiet regret: inner brows gently raised, gaze slightly lowered and to side, gently lowered upper eyelids, small downturned closed mouth, no smile, no tears. Keep adult character identity, head angle, and face shape.
Preserve Image 1's umbrella exactly: natural gray-blue canopy proportions, short external top ferrule, even curved panel lines and ribs, central upper canopy is uninterrupted fabric with NO straight vertical line from apex to front rim, continuous real metal pole and STRAIGHT CYLINDRICAL handle below canopy. Do NOT restore old J handle, old canopy center seam or old umbrella geometry from Image 2. Keep Image 1's pose, hand placement, hair, jewelry, blouse, cardigan and tiny yellow viewer-left wrist-cuff flower, watercolor manga style, scale and framing.
Output one clean transparent PNG sprite. Outside the actual character and umbrella must be fully transparent, clean edges, no stray colored marks, no disconnected specks or paint blobs, no background, no text or watermark.
```

