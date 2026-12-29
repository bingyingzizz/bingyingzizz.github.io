# 连续 + 沿闭三角形积分为零 $\implies$ 全纯
`imp.morera` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.goursat-triangle` Goursat 三角形引理 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `thm.morera` Morera 定理

应导数，故可逐次对核求导，得到光滑函数。第二式沿任一闭圆盘 $\overline{B(a,r)}\subset D$ 的边界积分。被积函数在圆周参数与积分变量组成的紧集上连续，故可用一致收敛的 Riemann 和交换积分。每个平移圆盘仍在 $D'$ 内，内层圆周积分由假设为零。

> 续见 proofs/imp.morera.6.md
