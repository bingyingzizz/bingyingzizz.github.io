# 抽取相邻距离可求和的子列，用单调收敛与控制收敛求极限
`imp.lp-banach` · 推出 · strong 边 · 根 `../`

`thm.minkowski` Minkowski 不等式 + `prop.lp-p-triangle` 小指数 Lᵖ 的 p 次三角不等式 + `prop.measurable-closure` 可测函数的封闭性 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 → `thm.lp-banach` L^p 的完备性

因此 $G$ 几乎处处有限。在 $G$ 有限处，$\sum_k f_k$ 绝对收敛，记和为 $F$。在可测零集 $\{G=\infty\}$ 上令 $F=0$。则 $F$ 可测，且 $|F|\le G$，故 $F\in L^p$。部分和 $S_n$ 满足 $|F-S_n|^p\le (2G)^p$，右侧可积。控制收敛定理给出 $\|F-S_n\|_p^p\to0$，从而 $d(F,S_n)\to0$。

**回到 Cauchy 列。** 对关于 $d$ 的 Cauchy 列 $(u_n)$，取严格递增的下标 $n_j$ 使 $m,n\ge n_j$ 时 $d(u_m,u_n)<2^{-j}$。级数

$$u_{n_1}+\sum_{j\ge1}(u_{n_{j+1}}-u_{n_j})$$

> 续见 proofs/imp.lp-banach.3.md
