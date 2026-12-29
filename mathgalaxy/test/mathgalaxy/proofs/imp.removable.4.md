# Cauchy 积分公式 $\implies$ Riemann 可去奇点定理
`imp.removable` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.riemann-removable` Riemann 可去奇点定理

**$I_\varepsilon(z)$ 与 $\varepsilon$ 无关。** 对每个固定的 $\varepsilon \in (0, |z - a|)$，$I_\varepsilon(z) = I_\rho(z) - f(z)$ 是个**定值**，不依赖 $\varepsilon$。既然它在 $\varepsilon \to 0$ 时趋于 $0$，只能是 $0$。

**收尾。** 对每个 $\rho < r$，$f(z) = I_\rho(z)$ 对 $z \in B(a, \rho) \setminus \{a\}$ 成立。令 $f(a) := I_\rho(a)$ 得到 $f$ 在 $B(a, \rho)$ 上的全纯延拓。不同 $\rho$ 给出的 $f(a)$ 相同，都等于 $\lim_{z \to a} f(z)$（由 $I_\rho$ 连续），所以这些延拓互相一致，拼成 $B(a, r)$ 上的全纯函数。$\blacksquare$
