# 二分闭弧与球面补集的约化同调
`imp.jordan-arc-complements` · 推出 · strong 边 · 根 `../`

`thm.mv-homology` Mayer–Vietoris（同调） + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.path-components-vs-connected` 道路分支与连通分量 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `lem.nested-intervals` 闭区间套定理 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.connected-clopen` 连通性的闭开集判据 → `thm.jordan-curve` Jordan 曲线定理

**闭合后出现两个分量。** 将 $C$ 分成只在两个端点 $a,b$ 相交的闭弧 $A,B$。对 $U=S^2\setminus A$ 和 $V=S^2\setminus B$ 再用 Mayer–Vietoris。由刚证的消没，连接映射给出
$$H_1(S^2\setminus\{a,b\})\xrightarrow{\sim}\widetilde H_0(S^2\setminus C).$$
左侧空间同胚于去一点的平面，以所去的点为圆心，沿半径把每个距离 $r>0$ 在时刻 $t$ 变为 $(1-t)r+t$，就形

> 续见 proofs/imp.jordan-arc-complements.8.md
