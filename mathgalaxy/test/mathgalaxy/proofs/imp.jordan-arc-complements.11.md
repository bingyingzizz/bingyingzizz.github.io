# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

**回到平面。** 设 $\infty\in D_2$。开连通曲面去掉一点仍道路连通。具体地，若一条道路经过该点，在避开两端点且包含于 $D_2$ 的小闭圆盘内，取首次进入与最后离开的边界点，将两点之间的路段换成圆周上的弧。故 $D_2\setminus\{\infty\}$ 仍连通。它包含某个大圆盘外的全部点，因而无界，$D_1$ 则有界。去掉 $\infty$ 不改变 $C$ 上

> 续见 proofs/imp.jordan-arc-complements.12.md
