# 网收敛与滤子收敛等价
`eq.net-filter` · 推出 · strong 边 · 根 `../`

`def.net` 网 + `def.filter` 滤子 + `def.topological-convergence` 极限（滤子/网） → `prop.net-tail-filter-convergence` 网与尾滤子的收敛等价

若 $A, B \in \mathcal{F}$，取两者所用的 $\lambda_{0}$ 的共同上界 $\nu$，则 $\lambda \ge \nu$ 时 $x_{\lambda} \in A \cap B$，故 $A \cap B \in \mathcal{F}$。所以 $\mathcal{F}$ 是滤子，即该网的尾滤子。

**收敛一致**：按网的收敛定义，$x_{\lambda} \to x$ 当且仅当网最终落在 $x$ 的每个邻域中，也就是 $\mathcal{F}$ 包含 $x$ 的每个邻域。这正是滤子的收敛 $\mathcal{F} \to x$。

**从滤子到网**

设 $\mathcal{F}$ 是滤子。取指标集

$$\Lambda := \{\, (F, x) : F \in \mathcal{F},\ x \in F \,\} , \qquad (F, x) \le (G, y) \iff G \subseteq F .$$

> 续见 proofs/eq.net-filter.3.md
