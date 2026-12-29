# 用平均值公式把最大模传播到整个连通区域
`imp.max-modulus` · 推出 · strong 边 · 根 `../`

`prop.holomorphic-mean-value` 全纯函数的平均值公式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.evt` 最值定理 → `thm.max-modulus` 最大模原理

**取最大值的点附近。** 设 $M = \sup_\Omega |f|$ 在**内点** $z_0$ 被取到（即 $|f(z_0)| = M$，且 $M < \infty$）。对任意 $r > 0$ 使 $\overline{B(z_0, r)} \subset \Omega$，由平均值公式：

$$M = |f(z_0)| = \left| \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\mathrm{d}\theta \right| \le \frac{1}{2\pi}\int_0^{2\pi} |f(z_0 + re^{i\theta})|\,\mathrm{d}\theta \le M.$$

两端都是 $M$，中间被夹住；而 $M - |f| \ge 0$ 连续且积分为零，故 $|f| \equiv M$ 在整个圆周上。

**传播到全区域。** 令 $E = \{ z \in \Omega : |f(z)| = M \}$。

$E$ 非空（含 $z_0$）；$E$ 在 $\Omega$ 中**开**（以上论证对任意最大值点和任意充分小的半径均适用，故 $z \in E$ 时整个小圆周都在 $E$ 里）；

> 续见 proofs/imp.max-modulus.2.md
