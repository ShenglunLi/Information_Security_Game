# 序幕與第一幕背景生成紀錄

工具：內建 image_gen。所有背景 transparent_background=false。

目前選用：車站 v04（依使用者照片重製）、辦公室 v01。先前車站 v01、v02 為未選用草稿。

## 車站原始構想（未選用）

```text
Use case: illustration-story.
Asset type: PROLOGUE background master for a Taiwanese workplace visual novel, responsive web use.
Create a SQUARE 1:1 high-resolution background illustration, ideally 2048 by 2048, full bleed with opaque background.
Scene: a quiet contemporary Taiwanese commuter railway station waiting area at early rainy morning, seen at normal adult eye level from INSIDE the sheltered station looking through a broad glass window toward a wet platform and softly distant tracks. Fine rain trails and small droplets on the glass, muted cool blue-gray dawn light, a hint of warm station light and subdued reflected brightness on the floor, ordinary clean rail-station architecture, slim window frames, part of an unoccupied bench at side, distant unobtrusive platform roof. Intimate everyday setting with gentle melancholy and room for reflective narration. No people, no prominent train as main subject, no legible signs, no logos.
Style: polished Japanese visual novel / manga background painting that matches clean manga character sprites with a VERY LIGHT watercolor finish. Precise believable architectural perspective, elegant fine lines, soft flat-to-gently graded color shapes, restrained transparent pigment washes and delicate granulation, clear readable forms. Not photorealistic, not oil painting, not heavy watercolor, not hyper-detailed texture. Natural proportions, straight architecture, no fisheye.
CRITICAL RESPONSIVE COMPOSITION: This is ONE universal square master that will be center-cropped for 16:9 desktop and narrow 9:19.5 mobile portrait. Put all essential scene identity in the intersection of those crops: middle 40 percent of width (x=30–70 percent) and middle 50 percent of height (y=25–75 percent). In that central safe area show uninterrupted rain-streaked glass, a recognizable quiet station platform beyond it, and a gentle ground/architecture anchor. Do not put a thick post across the central view. Leave calm nonessential architecture/sky/window in upper 25 percent, calm floor in lower 25 percent, and expandable nonessential station space on far sides. The square should still look like one coherent scene, NOT a collage or a template. A center crop must still unmistakably communicate rainy station, not just blank floor or sky. Keep the middle-lower foreground simple for transparent character overlays and a semi-transparent dialogue box.
No baked-in characters, no UI, no text, no frames, no crop guides, no watermarks.
```

## 車站最終參考照片重製（v04）

參考圖片已保存在 references/station_layout_reference.png。

```text
Use case: illustration-story.
Input image: user's railway station photograph, AUTHORITATIVE reference for physical railway layout, platform viewpoint, perspective, catenary support placement and overhead-wire geometry. Create a new coherent hand-painted visual novel background based on this photo.
Essential viewpoint: we stand ON THE RIGHT-HAND PLATFORM UNDER ITS ROOF looking LENGTHWISE ALONG THE TRACKS into the distance. Parallel rails extend from foreground lower left/center toward a central far vanishing point. Opposite platform and its roof at left, our sheltered platform at right, structural roof beams above right. Railway contact wires run longitudinally DIRECTLY ABOVE their corresponding tracks toward the SAME vanishing point, supported by plausible cross-arms and tall masts BESIDE the rails as in the photograph. Retain this real geometric arrangement; do not invent poles holding wires sideways across a flat distant platform.
Change weather/time: quiet EARLY MORNING RAIN, overcast pale blue-gray dawn, no sunset or bright orange horizon, soft damp mist in far distance, visible fine rain in exposed track corridor, realistically wet dark rails and ballast, wet platform tiles with restrained reflections and small puddles near roof drip edge, a few warm platform lights still on. Our sheltered walking area is less wet. A modest generic silver/gray-blue commuter train can stand at the left platform, nose in mid-distance, no branded livery or readable text. Remove visible people for character overlays.
Change rendering: Japanese visual novel / manga environment art with precise clean architectural drawing, softly simplified painted shapes, restrained colors, light cel-like structure and VERY SUBTLE watercolor washes/granulation. Matching clean anime half-body character sprites. Not a photo, not photorealism, not heavy watercolor. No logos or readable signage, no captions or UI.
RESPONSIVE MASTER: Output SQUARE 1:1 opaque full-bleed illustration, not the original landscape photo aspect. Recompose or extend sky/roof above and near foreground below naturally without distorting rails, train or platform. It will be center-cropped to 16:9 desktop AND 9:19.5 phone. Place vanishing point approximately x50%, y45%. Within central x30–70%, y25–75%, include recognizable longitudinal rails below their overhead wire, left train/front context and right platform edge/walkway. Both a narrow center portrait crop and a horizontal center crop must unmistakably show the correct platform-along-tracks viewpoint. Side architecture may crop away. Keep far top and bottom nonessential to story and lower foreground relatively calm for dialogue overlay.
Do not use any of the previous indoor window station compositions. NO foreground glass wall, no waiting-room viewpoint or rain-on-camera overlay, no sideways cross-track view. Natural station scale, physically plausible perspective and overhead wire clearance.
```

## 辦公室（v01）

```text
Use case: illustration-story.
Asset type: ACT ONE morning office background master for a Taiwanese insurance-brokerage workplace visual novel, responsive web use.
Create ONE SQUARE 1:1 high-resolution opaque full-bleed background illustration, ideally 2048 by 2048.
Scene: a believable modest contemporary Taiwanese insurance brokerage office on a rainy weekday morning, viewed at normal adult eye level from the newly arrived colleague's position near the entrance. Welcoming professional everyday space, warm off-white walls, pale wood desks, neutral gray ergonomic chairs, desktop monitors with dark inactive screens, orderly office storage with closed document folders. Soft cool daylight from broad rear windows with understated rain traces outside, balanced with mild warm indoor illumination. The office feels lived-in but tidy; a small modest mint plant in a pot on a desk fits the story. No people, no confidential documents laid open, no readable data, no logos or signs.
The central scene must show an obvious office workstation and window depth: a mid-distance pale wood desk with monitor slightly to one side, tucked chair, a small plant, and a hint of another workstation beside it. Far left and right show supporting desks or low storage that can be cropped. Lower foreground remains mostly calm floor with just a restrained desk edge to establish first-person office perspective, leaving room for transparent waist-up character sprites and a translucent dialogue box. Avoid a huge foreground monitor or furniture blocking where characters stand.
Style: polished Japanese visual-novel/manga background painting, consistent with clean anime character sprites and a quiet rainy station setting. Fine controlled architectural linework, clear simple shapes, soft local color and gentle shadows, VERY subtle watercolor washes and faint pigment granulation. Light hand-painted finish, not photorealistic, not overly textured, no dramatic lens effect. Physically correct straight desks/windows/monitors and coherent ordinary perspective.
CRITICAL RESPONSIVE COMPOSITION: square universal master will be center-cropped for 16:9 desktop, 4:3 tablet and narrow 9:19.5 phone portrait. Put essential office identity inside x=30–70 percent of width AND y=25–75 percent of height: readable mid-distance desk/chair/monitor and window daylight. No critical object exclusively at an edge. Upper 25 percent may be calm upper wall/window detail, lower 25 percent calm floor, outer sides nonessential office continuation. Center narrow crop must still look like an office, not a blank wall or empty aisle. Desktop horizontal crop should show a coherent two-desk office. Keep central lower area visually quiet to avoid competing with faces/UI.
No characters, no text, no UI, no border, no guides, no watermarks. One coherent finished environmental illustration.
```

