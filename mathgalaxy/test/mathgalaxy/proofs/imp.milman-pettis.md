# 将二次对偶球中的弱星逼近提升为原空间中的范数收敛
`imp.milman-pettis` · 推出 · strong 边 · 根 `../`

`thm.goldstine` Goldstine 定理 + `def.uniformly-convex` 一致凸 + `def.reflexive-space` 自反空间 + `def.net` 网 + `def.dual-banach` 连续对偶空间 + `def.weak-star-topology` 弱*拓扑 + `def.banach-space` Banach 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.dependent-choice` 依赖选择原理 + `prop.weak-star-net` 弱星收敛的判据 + `def.topological-convergence` 极限（滤子/网） → `thm.milman-pettis` Milman–Pettis 定理

只需证明任意 $\|\xi\|=1$ 的 $\xi\in X^{**}$ 落在自然嵌入 $J_X$ 的像中；零向量显然，其余情形用数乘。由 Goldstine 定理，$\xi$ 的每个弱星邻域 $U$ 都包含某个 $J_Xx$，其中 $x\in B_X$。用所有这样的 $(U,x)$ 作指标，按邻域反包含预序排列。两个邻域的交仍是邻域，故指标集有向。

> 续见 proofs/imp.milman-pettis.2.md
