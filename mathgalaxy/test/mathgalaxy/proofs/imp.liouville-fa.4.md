# Liouville 定理 $\implies$ 代数基本定理（复分析路线）
`imp.liouville-fa` · 推出 · strong 边 · 根 `../`

`prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 → `thm.fundamental-algebra` 代数基本定理

**用 Liouville 定理。** $g$ 是有界整函数，故 $g$ 是常数，从而 $p = 1/g$ 也是常数，与 $n \ge 1$（$a_n \ne 0$）矛盾。

由代数闭域的多项式判据得到其余结论。

> 要证每个非常数复多项式都有根。否则倒数是有界整函数，Liouville 定理迫使它为常数。
