# 闭覆盖有内点 $\implies$ 一致有界原理
`imp.fa-closedcover-ubp` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.ubp` 共鸣定理

$\|x\| \le r$：$\sup_i\|u_i x\| \le \sup_i\|u_i(x + x_0)\| + \sup_i\|u_i x_0\| \le 2k$（两项分别落在 $F_k$ 的两点上）。

> 续见 proofs/imp.fa-closedcover-ubp.3.md
