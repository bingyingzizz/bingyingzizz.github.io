# 由单调极限或可数不交并判定 σ-环
`imp.ring-monotone-sigma` · 推出 · strong 边 · 根 `../`

`def.set-ring` 集合环与集合代数 + `def.sigma-ring` σ-环 + `def.monotone-class` 单调类 → `thm.ring-monotone-sigma` 环 → σ-环 的判据

设 $\mathfrak A$ 是非空集合环。

**从可数并到单调极限。** 若 $\mathfrak A$ 是 $\sigma$-环，递增并和可数不交并都是可数并的特例。对递减列 $A_n\in\mathfrak A$，有
$$\bigcap_{n\ge1}A_n=A_1\setminus\bigcup_{n\ge2}(A_1\setminus A_n)\in\mathfrak A.$$
取差只用到首项，不要求全集属于这个环。

**从单调极限到不交并。** 若 $\mathfrak A$ 是单调类，对其中两两不交的集合 $B_n$，有限并 $C_n=\bigcup_{j=1}^nB_j$ 属于该环且递增。因此 $\bigcup_n B_n=\bigcup_n C_n\in\mathfrak A$。

> 续见 proofs/imp.ring-monotone-sigma.2.md
