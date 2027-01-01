# 逐点构造极限，再用统一的尾和估计
`imp.uniform-cauchy-series` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion` Cauchy 收敛准则 + `def.uniform-convergence` 一致收敛 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `thm.triangle` 三角不等式 + `prop.limit-order-preservation` 极限的保序性 → `thm.uniform-cauchy-series` 函数项级数一致收敛的 Cauchy 准则

注意 $\sum_{k=m+1}^{n}u_k=S_n-S_m$。

**必要性。** 设 $S_n\to S$ 一致。给定 $\varepsilon>0$，取 $N$ 使 $n\ge N$ 时对一切 $x$ 有 $|S_n(x)-S(x)|<\varepsilon/2$。则 $n>m\ge N$ 时 $|S_n(x)-S_m(x)|<\varepsilon$。

**充分性。** 对每个固定的 $x$，条件说明 $(S_n(x))$ 是 Cauchy 列，由 `thm.cauchy-criterion` 它收敛，记极限为 $S(x)$。给定 $\varepsilon>0$，取 $N$ 使 $n>m\ge N$ 时对一切 $x$ 有 $|S_n(x)-S_m(x)|<\varepsilon/2$。固定 $m\ge N$ 与 $x$，令 $n\to\infty$，得 $|S(x)-S_m(x)|\le\varepsilon/2<\varepsilon$。故 $S_m\to S$ 一致。∎
