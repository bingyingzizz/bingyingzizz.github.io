# 沿中心圆搬运局部同调方向
`imp.mobius-band-nonorientable` · 推出 · strong 边 · 根 `../`

`def.mobius-band` 莫比乌斯带 + `prop.mobius-band-manifold-boundary` 莫比乌斯带的流形结构与边界 + `def.topological-orientability` 拓扑可定向性 + `prop.orientation-double-cover` 定向双覆盖 + `thm.pi1-circle` 圆周的基本群 + `thm.hurewicz-one` 一维 Hurewicz 定理 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `prop.mobius-band-nonorientable` 莫比乌斯带的不可定向性

假设内部有定向图册。沿局部同胚将局部定向拉回条带；由 `prop.orientation-double-cover`，相对于条带标准平面局部同调生成元的符号局部恒定。条带连通，故符号恒定。但 $W$ 中 $(0,0)$ 与 $(1,0)$ 送至同一点，二处参数相差变换 $(s,v)\mapsto(s+1,-v)$。平移保持局部定向，而横向坐标 $v$ 变号的反射 $(s,v)\mapsto(s,-v)$ 颠倒平面局部

> 续见 proofs/imp.mobius-band-nonorientable.4.md
