# 由单调极限或可数不交并判定 σ-环
`imp.ring-monotone-sigma` · 推出 · strong 边 · 根 `../`

`def.set-ring` 集合环与集合代数 + `def.sigma-ring` σ-环 + `def.monotone-class` 单调类 → `thm.ring-monotone-sigma` 环 → σ-环 的判据

**从不交并到任意可数并。** 假设环对可数不交并封闭。给定任意序列 $A_n\in\mathfrak A$，取 $B_1=A_1$，并对 $n\ge2$ 令
$$B_n=A_n\setminus\bigcup_{j<n}A_j.$$
这些集合仍在环中，且两两不交。每个属于原并集的点在首次出现时被保留，所以 $\bigcup_n A_n=\bigcup_n B_n\in\mathfrak A$。

> 把可数并分解为不交并，只需要有限并和差。
