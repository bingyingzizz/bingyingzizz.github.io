# 沿中心圆搬运局部同调方向
`imp.mobius-band-nonorientable` · 推出 · strong 边 · 根 `../`

`def.mobius-band` 莫比乌斯带 + `prop.mobius-band-manifold-boundary` 莫比乌斯带的流形结构与边界 + `def.topological-orientability` 拓扑可定向性 + `prop.orientation-double-cover` 定向双覆盖 + `thm.pi1-circle` 圆周的基本群 + `thm.hurewicz-one` 一维 Hurewicz 定理 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 → `prop.mobius-band-nonorientable` 莫比乌斯带的不可定向性

二次整同调方向：由 `thm.excision` 在小圆盘算局部同调，由 `cor.contractible-pair-homology` 连接映射识别为去心圆盘的一次整同调，反射与连接映射由 `prop.relative-homology-functoriality` 交换。去心圆盘径向收缩到小圆周，且径向收缩与反射交换，由 `thm.homotopy-invariance` 可在圆周上计算该作用；反射在圆周的绕数取负，由 

> 续见 proofs/imp.mobius-band-nonorientable.5.md
