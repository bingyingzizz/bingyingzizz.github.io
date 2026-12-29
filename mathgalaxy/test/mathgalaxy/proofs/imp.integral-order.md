# 可积的定义 $\implies$ 保序与绝对值不等式
`imp.integral-order` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `thm.riemann-criterion` 可积的振幅判据 + `prop.integral-linear` 积分的线性与区间可加 → `prop.integral-order` 积分的保序与估计

**保序**：设 $f \le g$ 处处成立。

对每个分割 $P$ 与每个标记 $\xi$ 都有 $S(f, P, \xi) \le S(g, P, \xi)$，令 $\|P\| \to 0$ 得 $\int f \le \int g$。

特别地 $f \ge 0 \implies \int f \ge 0$。

**绝对值**：由 $|f| = f^{+} + f^{-}$，其中 $f^{+} := \max(f, 0)$、$f^{-} := \max(-f, 0)$ 都是「连续函数与 $f$ 的复合」，可积（用振幅判据：$\omega(|f|) \le \omega(f)$ 逐段成立，正部与负部也分别满足同样的振幅估计，因为这两个截断映射都不增大距离）。

又 $-|f| \le f \le |f|$，由保序性得

> 续见 proofs/imp.integral-order.2.md
