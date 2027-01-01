# 三角形与矩形用原函数，圆周用光滑逼近
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

两种路径的长度都不超过 $\sqrt2|h|$，沿途各点距 $z$ 不超过 $|h|$。由连续性积分存在，且
$$\left|\frac{F(z+h)-F(z)}{h}-f(z)\right|\le\sqrt2\max_{|\zeta-z|\le |h|}|f(\zeta)-f(z)|\longrightarrow0.$$
故 $F$ 全纯且 $F'=f$。由 `thm.cauchy-higher-derivative`，全纯函数 $F$ 的导数全纯，故 $f$ 全纯。

> 续见 proofs/imp.morera.4.md
