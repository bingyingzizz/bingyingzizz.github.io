# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

总误差乘上 $1/(2\pi)$ 控制为 $\varepsilon/2$ 以下，故 $\sup_K|f-R|<\varepsilon/2$。$R$ 是以 $\zeta_j\in\Gamma\subset\mathbb{C}\setminus K$ 为可能极点的有理函数。

> 续见 proofs/imp.runge.7.md
