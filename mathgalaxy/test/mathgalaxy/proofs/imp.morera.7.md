# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

一，$|g(z)-f(z)|$ 不超过 $f$ 在距离不大于 $\varepsilon$ 的点对上的振幅上界，故在 $D$ 上一致趋于零。由 Goursat 引理，$g$ 沿其中任意闭三角形的边界积分为零。积分之差的模不超过周长乘以一致误差，所以 $f$ 也满足三角形条件。应用已证的第一种情形即可。

> 连续性保证所用线积分存在，并使差商的误差趋于零。
