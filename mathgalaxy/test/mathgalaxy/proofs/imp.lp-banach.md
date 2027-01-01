# 抽取相邻距离可求和的子列，用单调收敛与控制收敛求极限
`imp.lp-banach` · 推出 · strong 边 · 根 `../`

`thm.minkowski` Minkowski 不等式 + `prop.lp-p-triangle` 小指数 Lᵖ 的 p 次三角不等式 + `prop.measurable-closure` 可测函数的封闭性 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.finite-integral-consequences` 积分有限则几乎处处有限 → `thm.lp-banach` L^p 的完备性

**选取距离。** 令 $s=\min(1,p)$，记 $d(f,g)=\|f-g\|_p^s$。当 $p\ge1$ 时，Minkowski 不等式给出范数的三角不等式。当 $0<p<1$ 时，`prop.lp-p-triangle` 给出拟范数及 $p$ 次三角条件。由正定性、对称性及该条件知 $d$ 是度量。

**求和。** 设 $\sum_k\|f_k\|_p^s=B<\infty$，选取可测代表，令 $G_n=\sum_{k\le n}|f_k|$。反复应用上述三角不等式得 $\|G_n\|_p^s\le B$。令 $G=\lim_n G_n$，由单调收敛定理，

$$\int G^p=\lim_n\int G_n^p\le B^{p/s}.$$

> 续见 proofs/imp.lp-banach.2.md
