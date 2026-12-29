# 闭覆盖有内点 $\implies$ 一致有界原理
`imp.fa-closedcover-ubp` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.ubp` 共鸣定理

令 $F_k := \{x \in E : \sup_i \|u_i x\| \le k\}$。每个 $\{x : \|u_i x\| \le k\}$ 是闭集（有界线性算子由 `thm.linear-continuous-bounded` 连续；反三角不等式给范数连续），任意闭集的交仍闭，故 $F_k$ 闭。
逐点有界给出 $E=\bigcup_{k\ge1}F_k$。因为 $E$ 完备，由 Baire 纲定理，$E$ 是 Baire 空间。由可数闭覆盖引理，所有 $F_k$ 的内部之并在 $E$ 中稠密。由于 $E$ 含零向量，至少一个 $F_k$ 有内点，故存在 $x_0\in E$ 和 $r>0$ 使 $B(x_0,2r)\subseteq F_k$。
对 

> 续见 proofs/imp.fa-closedcover-ubp.2.md
