# 沿中心圆搬运局部同调方向
`imp.mobius-band-nonorientable` · 推出 · strong 边 · 根 `../`

`def.mobius-band` 莫比乌斯带 + `prop.mobius-band-manifold-boundary` 莫比乌斯带的流形结构与边界 + `def.topological-orientability` 拓扑可定向性 + `prop.orientation-double-cover` 定向双覆盖 + `thm.pi1-circle` 圆周的基本群 + `thm.hurewicz-one` 一维 Hurewicz 定理 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `prop.mobius-band-nonorientable` 莫比乌斯带的不可定向性

由 `prop.mobius-band-manifold-boundary`，中心圆在无边内部。取中心圆的小邻域，把横向坐标写成 $v=t-1/2$，则接缝是 $(0,v)\sim(1,-v)$。在开条带 $W=(-\varepsilon,1+\varepsilon)\times(-\delta,\delta)$（$0<\varepsilon<1/4$、$0<\delta<1/2$）用局部同胚送到内部：$0\le s\le1$ 时取 $[s,1/2+v]$，$s<0$ 时取 $[s+1,1/2-v]$，$s>1$ 时取 $[s-1,1/2-v]$。接缝相容，局部坐

> 续见 proofs/imp.mobius-band-nonorientable.2.md
