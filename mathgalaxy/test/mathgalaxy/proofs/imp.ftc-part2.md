# 微分中值定理与标记和极限给出 Newton–Leibniz 公式
`imp.ftc-part2` · 推出 · strong 边 · 根 `../`

`thm.mvt` Lagrange 中值定理 + `def.riemann-integrable` Riemann 可积 → `thm.ftc-riemann-part2` Newton–Leibniz 公式

设 $F$ 可导、$f := F'$ 可积。取分割 $P = \{ a = x_0 < \cdots < x_n = b \}$。对每一段用 Lagrange 中值定理：存在 $\xi_i \in (x_{i-1}, x_i)$ 使

$$F(x_i) - F(x_{i-1}) = F'(\xi_i)\,\Delta x_i = f(\xi_i)\,\Delta x_i$$

对各段求和，左端**裂项**：

$$F(b) - F(a) = \sum_{i} \bigl( F(x_i) - F(x_{i-1}) \bigr) = \sum_i f(\xi_i)\,\Delta x_i = S(f, P, \xi)$$

右端正是一个 Riemann 和。令 $\|P\| \to 0$，由 $f$ 可积，$S(f, P, \xi) \to \int_a^b f$；左端与 $P$ 无关，故 $F(b) - F(a) = \int_a^b f$。∎

> 由中值定理选出的特殊标记和恒为端点差。导数的可积性保证任意充分细的标记和都趋于同一积分。
