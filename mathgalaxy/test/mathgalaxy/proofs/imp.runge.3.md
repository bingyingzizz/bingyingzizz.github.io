# 网格上的 Cauchy 表示、围道积分的分割和逼近，再沿路径搬运极点
`imp.runge` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `thm.geometric-series` 几何级数 → `thm.runge` Runge 逼近定理

对 $z\in\operatorname{int}S$ 且不在网格线上，$z$ 只属于一个方格 $Q_0$。对每个方格 $Q\subset S$，$\int_{\partial Q}\frac{f(\zeta)}{\zeta-z}\,d\zeta$ 在 $Q\ne Q_0$ 时为 $0$（被积函数在 $Q$ 的邻域全纯，Cauchy–Goursat），在 $Q=Q_0$ 时为 $2\pi i f(z)$（Cauchy 积分公式）。求和得
$$f(z)=\frac1{2\pi i}\int_\Gamma\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$
两端在 $z\in\operatorname{int}S\setminus\Gamma$ 上连续，网格线上的点由稠密性补上，故

> 续见 proofs/imp.runge.4.md
