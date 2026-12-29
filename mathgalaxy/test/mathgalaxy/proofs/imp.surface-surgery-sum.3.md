# 封盘识别局部模型，再沿边界接回
`imp.surface-surgery-sum` · 推出 · strong 边 · 根 `../`

`def.handle` 环柄 + `def.crosscap` 交叉帽 + `def.mobius-band` 莫比乌斯带 + `ex.torus` 环面 T² + `ex.projective-plane` 射影平面 RP² + `prop.eulerchar-connected-sum` 连通和的 Euler 示性数 + `def.topological-orientability` 拓扑可定向性 + `prop.orientation-double-cover` 定向双覆盖 + `prop.connected-sum-seam` 连通和的接缝邻域 → `prop.surface-surgery-sum` 加柄与加交叉帽的连通和模型

加交叉帽时，把小盘外侧环带写成 $(\theta,r)$，$0\le r\le1$，在 $r=0$ 识别对径点。取 $0\le\theta\le\pi$，用带符号坐标 $s$ 表示 $(\theta,s)$（$s\ge0$）和 $(\theta+\pi,-s)$（$s\le0$）。两端按 $(0,s)\sim(\pi,-s)$ 粘合，即莫比乌斯带。将环带内外互换，这正是圆盘边界对径识别后去掉中心小盘的模型。

> 续见 proofs/imp.surface-surgery-sum.4.md
