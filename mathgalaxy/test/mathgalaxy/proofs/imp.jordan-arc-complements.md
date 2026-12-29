# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

由 `prop.stereographic-homeomorphism`，将平面视为去掉无穷远点 $\infty$ 的球面 $S^2$，以下用整系数约化奇异同调。曲线与闭弧都是紧集的连续像，在球面上闭。它们的补集是开集，每个点的任意邻域都含一个围绕该点的坐标开圆盘。圆盘内两点可用线段相连，故补集局部道路连通。由 `prop.path-components-vs-connected`，道路连通分支与连

> 续见 proofs/imp.jordan-arc-complements.2.md
