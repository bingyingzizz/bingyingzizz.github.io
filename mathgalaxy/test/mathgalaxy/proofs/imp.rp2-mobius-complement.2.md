# 用有符号极坐标识别外圆对径环带
`imp.rp2-mobius-complement` · 推出 · strong 边 · 根 `../`

`prop.rp2-disk-model` 实射影平面的圆盘模型 + `def.mobius-band` 莫比乌斯带 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.rp2-mobius-complement` 实射影平面去盘的莫比乌斯带模型

取矩形 $0\le\theta\le\pi$、$-1\le u\le1$；当 $u\ge0$ 时送至极坐标 $(2-u,\theta)$，当 $u\le0$ 时送至 $(2+u,\theta+\pi)$。两式在 $u=0$ 处取同一商点。除所生成的 $(0,u)\sim(\pi,-u)$（含端点）外，不再有不同点落到同一商点；所有商点均有原像。前者是 `def.mobius-band` 的矩形反向配边模型。所得连续双射从紧矩形商到射影平面的 Hausdorff 子空间，由 `prop.homeomorphism-criteria` 为同胚，两条长边 $u=\pm1$ 的像正是内圆。

> 续见 proofs/imp.rp2-mobius-complement.3.md
