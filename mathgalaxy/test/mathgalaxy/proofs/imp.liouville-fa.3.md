# Liouville 定理 $\implies$ 代数基本定理（复分析路线）
`imp.liouville-fa` · 推出 · strong 边 · 根 `../`

`prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.liouville` Liouville 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 + `prop.complex-triangle` 模长的三角不等式 + `prop.complex-field` 复数域与模的乘法性 → `thm.fundamental-algebra` 代数基本定理

由 Heine–Borel 定理，闭圆盘是紧集。在 $\overline{B(0, R_0)}$ 上，由复可微蕴含连续且取模连续，实值函数 $|g|$ 连续；紧集上的连续实函数有界，记它的一个上界为 $M_0$。

于是 $|g| \le \max\{1, M_0\}$ 在全平面成立。

> 续见 proofs/imp.liouville-fa.4.md
