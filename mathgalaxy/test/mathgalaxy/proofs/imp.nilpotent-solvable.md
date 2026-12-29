# 逐项比较导出列与下中心列
`imp.nilpotent-solvable` · 推出 · strong 边 · 根 `../`

`def.nilpotent-group` 幂零群 + `prop.derived-series-solvability` 可解性的导出列判据 + `def.derived-series` 导出列 + `def.commutator-subgroup` 换位子群 + `thm.induction` 归纳原理与递推定义 → `prop.nilpotent-solvable` 幂零群可解

记导出列第 $i$ 项为 $D_i$，即 $D_i=G^{(i)}$。把它与下中心列第 $i$ 项 $\gamma_i$ 比较，证明 $D_i\subseteq\gamma_i$。初始 $D_0=G=\gamma_0$。若包含关系对 $i$ 成立，则对 $x,y\in D_i$ 有 $x\in G$ 且 $y\in\gamma_i$，所以每个生成元 $[x,y]$ 都在 $[G,\gamma_i]$ 中。于是


> 续见 proofs/imp.nilpotent-solvable.2.md
