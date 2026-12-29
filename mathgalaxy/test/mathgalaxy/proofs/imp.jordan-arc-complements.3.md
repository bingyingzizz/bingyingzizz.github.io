# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

**闭弧不分离球面。** 先证对任意嵌入弧 $K=h([0,1])\subset C$，$S^2\setminus K$ 的约化零次和一次同调都消失。将弧按参数二等分为 $K_1,K_2$。它们的补集 $U,V$ 的交是 $S^2\setminus K$，并是去掉公共端点的球面，后者同胚于平面，故由同伦不变性可知其约化同调为零。于是 `thm.mv-homology` 给出同构


> 续见 proofs/imp.jordan-arc-complements.4.md
