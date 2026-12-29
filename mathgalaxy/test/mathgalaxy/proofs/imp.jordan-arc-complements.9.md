# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

**两侧的共同边界。** 每个 $D_i$ 开，另一个分量也开，故 $\partial D_i\subset C$。给定 $p\in C$ 及其任意开邻域 $W$，在 $C$ 上取含 $p$ 且落在 $W$ 中的一小段相对开弧 $J$。若 $W$ 与 $D_i$ 不交，则 $D_i$ 在 $S^2\setminus(C\setminus J)$ 中仍是非空真开闭子集，因为 $\overline{D_i}$ 也避开 $J$。这与闭弧 $C\setminus J$ 的补集连通矛盾。因此 

> 续见 proofs/imp.jordan-arc-complements.10.md
