# Cauchy–Riemann 方程 $\implies$ 保角性即全纯且导数非零
`imp.conformal` · 推出 · strong 边 · 根 `../`

`thm.cauchy-riemann` Cauchy–Riemann 方程 + `def.holomorphic` 全纯函数 → `prop.conformal-iff` 保角性

保角（保向）意味着 $T$ 把非零向量映成非零向量，并保持有向夹角：对非零 $u, v$，$Tv/Tu \in (v/u)\cdot(0,\infty)$。取 $u = 1$、$v = e^{i\theta}$，得 $(A + Be^{-2i\theta})/(A + B)$ 对一切 $\theta$ 是正实数。

若 $B \ne 0$，当 $\theta$ 变动时 $A + Be^{-2i\theta}$ 画出以 $A$ 为圆心、$|B|$ 为半径的整个圆周，不可能含于一条从原点出发的射线，矛盾。故 $B = 0$，$T(\Delta z) = A\Delta z$，并且 $A = T(1) \ne 0$。

而 $B = \partial f/\partial \bar z(z_0) = 0$ 正是 CR 方程；$f$ 在 $z_0$ 复可微且 $f'(z_0) = A \ne 0$。

> 续见 proofs/imp.conformal.3.md
