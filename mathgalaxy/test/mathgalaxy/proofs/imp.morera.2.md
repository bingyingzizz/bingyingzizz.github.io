# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

**矩形。**在开集中取小开矩形并固定 $a$，改用先水平后竖直的折线定义 $F$。由矩形条件，也可以先竖直后水平。因此改变终点的横坐标时可选水平末段，改变纵坐标时可选竖直末段。将增量分成这两步，函数差就是从 $z$ 到 $z+h$ 的相应折线积分。

> 续见 proofs/imp.morera.3.md
