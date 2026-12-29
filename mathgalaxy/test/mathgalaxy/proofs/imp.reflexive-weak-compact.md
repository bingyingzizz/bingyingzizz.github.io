# 典范嵌入转移紧性，再用弱星闭性与稠密性
`imp.reflexive-weak-compact` · 推出 · strong 边 · 根 `../`

`prop.bidouble-isometry` 到二次对偶的自然映射保范 + `thm.banach-alaoglu` Banach–Alaoglu 定理 + `thm.goldstine` Goldstine 定理 + `def.weak-topology` 弱拓扑 + `def.weak-star-topology` 弱*拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.reflexive-space` 自反空间 → `prop.reflexive-weak-compact` 自反性与闭单位球的弱紧性

记自然嵌入为 $J$。因 $(Jx)(\varphi)=\varphi(x)$，$X$ 上的弱拓扑正是 $J$ 从 $X^{**}$ 上弱星拓扑拉回的拓扑，故 $J$ 将 $B_X$ 同胚映到 $J(B_X)$。
若 $X$ 自反，因 $J$ 为满等距映射，$J(B_X)=B_{X^{**}}$，后者由 Banach–Alaoglu 定理弱星紧。
反之若 $B_X$ 弱紧，则 $J(B_X)$ 弱星紧。不同的双对偶元素在某个 $\varphi\in X^*$ 上取值不同，利用该坐标的互不相交开邻域可将二者分离，故弱星拓扑为 Hausdorff 拓扑。于是紧子集 

> 续见 proofs/imp.reflexive-weak-compact.2.md
