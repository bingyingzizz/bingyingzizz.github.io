# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

**离散化。** $f(\zeta)/(\zeta-z)$ 在 $\Gamma\times K$ 上一致连续（$\Gamma\cap K=\emptyset$ 且都紧），把 $\Gamma$ 分段取 围道积分的分割和 $R(z)=\frac1{2\pi i}\sum_j\frac{f(\zeta_j)}{\zeta_j-z}\Delta\zeta_j$，由 `prop.contour-sum-estimate`，各小边积分与取样值的差至多为其长度乘该边内被积函数的振幅（对 $z\in K$ 一致）；由一致连续性，可把总误差乘上 $1/(2\pi)$ 控制为 $\varepsilon/2$ 以下，故 $\sup_K|f-R|<\varepsilon/2$

> 续见 proofs/imp.runge.6.md
