# 外测度 + 可切集 $\implies$ σ-代数与完备测度
`imp.outer-carath` · 推出 · strong 边 · 根 `../`

`def.outer-measure` 外测度 + `def.caratheodory-measurable` μ*-可测集 → `thm.caratheodory` Carathéodory 定理

而右边前三项合起来 $\ge \mu^{*}(E\cap (A\cup B))$（次可加），最后一项 $= \mu^{*}(E\cap (A\cup B)^{c})$。反向不等式由次可加自动成立，故 $A \cup B \in \mathcal{M}$。

**② $\mathcal{M}$ 是 $\sigma$代数。** 设 $A_{j} \in \mathcal{M}$ 两两不交，$A = \bigcup A_{j}$。对任意 $E$ 归纳得到

$$\mu^*(E \cap \bigcup_{j\le n} A_j) = \sum_{j\le n} \mu^*(E \cap A_j)$$

（每一步用 $A_{n}$ 把 $E \cap B_{n}$ 切开，其中 $B_{n} := \bigcup_{j \le n}A_{j}$，由 ① 属于 $\mathcal{M}$。）因 $B_{n} \in \mathcal{M}$，用 $B_{n}$ 切开 $E$，再用单调性（$B_{n}^{c} \supseteq A^{c}$）：

> 续见 proofs/imp.outer-carath.3.md
