# 逐项比较导出列与下中心列
`imp.nilpotent-solvable` · 推出 · strong 边 · 根 `../`

`def.nilpotent-group` 幂零群 + `prop.derived-series-solvability` 可解性的导出列判据 + `def.derived-series` 导出列 + `def.commutator-subgroup` 换位子群 + `thm.induction` 归纳原理与递推定义 → `prop.nilpotent-solvable` 幂零群可解

$$D_{i+1}=[D_i,D_i]\subseteq [G,\gamma_i]=\gamma_{i+1}.$$
若 $\gamma_c=\{e\}$，则 $D_c=\{e\}$。由 `prop.derived-series-solvability` 得 $G$ 可解。

> 包含可以严格。在 $S_3$ 中取 $s=(1\,2)$、$r=(1\,2\,3)$。交换子的符号总是正的，而 $srs^{-1}=r^{-1}$，故 $[s,r]=r^{-2}=r$。于是 $D_1=\gamma_1=A_3=\langle r\rangle$。交错群 $A_3$ 由一个三循环生成，因而交换，所以 $D_2=\{e\}$，但同一个交换子 $[s,r]$ 仍在 $[S_3,A_3]$ 中，故 $\gamma_2=A_3$。下中心列从此恒为 $A_3$，因此 $S_3$ 可解但不幂零。
