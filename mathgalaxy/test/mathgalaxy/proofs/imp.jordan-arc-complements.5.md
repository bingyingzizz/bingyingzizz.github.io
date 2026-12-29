# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

若有非零类，取代表它的有限闭链 $z$，零次时要求系数和为零。每次二分后，总有一半使同一条链在其补集内仍不为边缘。这样得到一列递降的闭弧，相应的闭参数区间嵌套且长度趋零。由 `lem.nested-intervals`，这些闭弧的交只含一点 $p$。在 $S^2\setminus\{p\}$ 中，$z$ 是某条有限链的边缘。这条填充链的像的并是紧集，而所选闭

> 续见 proofs/imp.jordan-arc-complements.6.md
