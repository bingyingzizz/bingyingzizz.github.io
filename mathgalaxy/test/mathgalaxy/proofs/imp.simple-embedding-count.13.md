# 嵌入对应不同的根，再按不可分重数计数
`imp.simple-embedding-count` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.root-bound` 根的个数不超过次数 + `cor.irreducible-inseparable` 不可约多项式的重根判据 + `cor.frobenius-root-multiplicity` 正特征下根的精确重数 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.simple-embedding-count` 单扩张的嵌入个数

$\deg m/p^e=\deg g$。

> 设 $\alpha$ 在 $F$ 上代数，极小多项式为 $m$。域嵌入 $\sigma:F\to M$ 到 $F(\alpha)$ 的延拓与 $m^\sigma$ 在 $M$ 中的不同根一一对应，延拓数至多为 $[F(\alpha):F]$。若 $m^\sigma$ 在 $M$ 中分裂，取等当且仅当 $\alpha$ 在 $F$ 上可分。在同一分裂条件下，若 $\operatorname{char}F=p>0$ 且 $m(x)=g(x^{p^e})$，其中 $e$ 是非负整数，$g\in F[x]$ 不可约且 $g'\ne0$，则延拓数为 $\deg g$。
