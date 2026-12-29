# Cauchy 积分公式 $\implies$ Riemann 可去奇点定理
`imp.removable` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.riemann-removable` Riemann 可去奇点定理

**把 $f$ 写成两个 Cauchy 型积分之差。** 取 $0 < \rho < r$ 与 $0 < \varepsilon < |z - a| < \rho$。$f$ 在闭环域 $\{\varepsilon \le |\zeta - a| \le \rho\}$ 的一个邻域上全纯（该邻域含于 $B(a, r) \setminus \{a\}$），在环域 $\{\varepsilon < |\zeta - a| < \rho\}$ 中挖去以 $z$ 为心的小闭盘。对 $f(\zeta)/(\zeta-z)$ 用多连通 Cauchy–Goursat 定理，外圆积分减去内圆积分等于小圆的正向积分。再在小圆上用 Cauchy 积分公式：

> 续见 proofs/imp.removable.2.md
