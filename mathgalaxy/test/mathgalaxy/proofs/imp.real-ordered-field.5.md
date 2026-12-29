# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

稠密：若 $\alpha < \beta$，取代表元 $x \in \alpha$、$y \in \beta$ 与正有理数 $q$ 使 $n \ge N_{1}$ 时 $x_n + q \le y_n$。由 Cauchy 性再取 $N \ge N_{1}$，使 $m, n \ge N$ 时 $|x_m - x_n| < q/4$、$|y_m - y_n| < q/4$。令有理数 $r := (x_N + y_N)/2$。对一切 $n \ge N$：
$$r - x_n = \tfrac{y_N - x_N}{2} + (x_N - x_n) \ge \tfrac{q}{2} - \tfrac{q}{4} = \tfrac{q}{4},\qquad y_n - r = \tfrac{y_N - x_N}{2} + (y_n - y_N) \ge \tfrac{q}{4}.$$
故常数列 $r$ 满足 $\alpha < [r] < \beta$。

> 续见 proofs/imp.real-ordered-field.6.md
