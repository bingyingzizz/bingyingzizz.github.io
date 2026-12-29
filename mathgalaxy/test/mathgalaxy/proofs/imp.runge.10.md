# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

，$\frac1{z-b_i}$ 是 $\frac1{z-b_{i+1}}$ 的多项式的一致极限；多项式在有界函数上的复合保持一致逼近，所以 $\frac1{z-a}$ 可被 $\frac1{z-t}$ 的多项式逼近。于是 $R$ 可换成极点只在每个分支中预先指定的点的有理函数（有界分支取其中的指定点，无界分支也可选有限点，或按下一步取 $\infty$）。

> 续见 proofs/imp.runge.11.md
