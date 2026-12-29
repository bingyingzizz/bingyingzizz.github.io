# Liouville 定理 $\implies$ 代数基本定理（复分析路线）
`imp.liouville-fa` · 推出 · strong 边 · 根 `../`

`prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 → `thm.fundamental-algebra` 代数基本定理

**$1/p$ 有界。** 由模长的三角不等式与模的乘法性，先估 $|p|$ 的下界（不妨设 $|z| \ge 1$）：

$$|p(z)| \ge |a_n||z|^n - \sum_{k=0}^{n-1}|a_k||z|^k \ge |a_n||z|^n - n\,C\,|z|^{n-1},$$

其中 $C = \max_{k < n}|a_k|$。

右端当 $|z|$ 足够大时 $\ge \frac{|a_n|}{2}|z|^n \to +\infty$。

故存在 $R_0$ 使 $|z| > R_0$ 时 $|p(z)| \ge 1$，从而 $|g(z)| \le 1$。

> 续见 proofs/imp.liouville-fa.3.md
