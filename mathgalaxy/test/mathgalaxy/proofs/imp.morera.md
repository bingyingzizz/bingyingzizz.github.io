# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

**三角形。**在小圆盘内固定 $a$，令 $F(z)=\int_{[a,z]} f(\zeta)\,d\zeta$。三角形边界积分为零给出 $F(z+h)-F(z)=\int_{[z,z+h]} f(\zeta)\,d\zeta$；三点共线时也由线段积分可加性成立。

> 续见 proofs/imp.morera.2.md
