# 闭覆盖有内点 $\implies$ 一致有界原理
`imp.fa-closedcover-ubp` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.ubp` 共鸣定理

对任意 $y \ne 0$ 取 $x = r y/\|y\|$，得 $\|u_i y\| \le 2k\|y\|/r$ 对一切 $i$，由算子范数的最小常数性质， $\sup_i \|u_i\| \le 2k/r < \infty$。

∎

> 完备性用于从闭覆盖中找到一个有统一界的开球。利用线性将球心移到零，再缩放到单位球。
