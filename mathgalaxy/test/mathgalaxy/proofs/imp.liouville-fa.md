# Liouville 定理 $\implies$ 代数基本定理（复分析路线）
`imp.liouville-fa` · 推出 · strong 边 · 根 `../`

`prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 → `thm.fundamental-algebra` 代数基本定理

设 $p(z) = a_n z^n + \cdots + a_1 z + a_0$，$n \ge 1$，$a_n \ne 0$。反设 $p$ 在 $\mathbb{C}$ 上没有零点。

**$1/p$ 是整函数。** $p$ 处处不为零，故 $g := 1/p$ 在 $\mathbb{C}$ 上全纯（多项式逐项可导，倒数的差商为 $-\frac{p(z+h)-p(z)}{h\,p(z+h)p(z)}$，当 $h\to0$ 时收敛）。

> 续见 proofs/imp.liouville-fa.2.md
