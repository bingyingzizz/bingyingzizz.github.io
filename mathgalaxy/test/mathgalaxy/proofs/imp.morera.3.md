# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

两种路径的长度都不超过 $\sqrt2|h|$，沿途各点距 $z$ 不超过 $|h|$。由连续性积分存在，且
$$\left|\frac{F(z+h)-F(z)}{h}-f(z)\right|\le\sqrt2\max_{|\zeta-z|\le |h|}|f(\zeta)-f(z)|\longrightarrow0.$$
故 $F$ 全纯且 $F'=f$。由全纯函数的高阶导数公式与 Taylor 定理，$f$ 和其导数都全纯，且 $f$ 局部可展成幂级数。

> 续见 proofs/imp.morera.4.md
