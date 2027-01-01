# 三角不等式与逐点取极限
`imp.uniform-cauchy-criterion` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.uniform-cauchy` 一致 Cauchy 列 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `thm.triangle` 三角不等式 + `prop.limit-order-preservation` 极限的保序性 → `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则

若一致收敛，给定 $\varepsilon>0$，取 $N$ 使 $n\ge N$ 时对所有 $x$ 都有 $|f_n(x)-f(x)|<\varepsilon/2$。对 $m,n\ge N$，由三角不等式得 $|f_m(x)-f_n(x)|<\varepsilon$。
反之，固定 $x$ 后，$(f_n(x))$ 为实数 Cauchy 列，令 $f(x)$ 为其极限。由一致 Cauchy 性，存在与 $x$ 无关的 $N$，使 $m,n\ge N$ 时对所有 $x$ 都有 $|f_m(x)-f_n(x)|<\varepsilon/2$。固定 $n\ge N$ 和 $x$，令 $m\to\infty$，得 $|f(x)-f_n(x)|\le\varepsilon/2<\varepsilon$，故一致收敛。
