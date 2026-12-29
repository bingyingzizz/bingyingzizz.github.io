# 可积的定义 $\implies$ 保序与绝对值不等式
`imp.integral-order` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `thm.riemann-criterion` 可积的振幅判据 + `prop.integral-linear` 积分的线性与区间可加 → `prop.integral-order` 积分的保序与估计

$$-\int |f| \le \int f \le \int |f| \quad\Longrightarrow\quad \Bigl| \int_a^b f \Bigr| \le \int_a^b |f|$$

**基本估计**：$|f| \le M$ 时由保序性 $\int |f| \le \int M = M(b - a)$，配合上一条即得。∎

> $\omega(|f|) \le \omega(f)$ 是逐段证明的：$\sup |f| - \inf |f| \le \sup f - \inf f$（反向三角不等式）。
