# 由 Hom 与极限交换
`imp.representable-preserves-limits` · 推出 · strong 边 · 根 `../`

`def.representable` 表示函子 + `def.limit` 极限/余极限 + `def.category-of-sets` 集合范畴 Set → `prop.representable-preserves-limits` 可表函子保所有极限

按 `def.representable`，取自然同构 $F\cong h^X$。设 $D : I \to \mathcal{C}$ 是图，$\varprojlim D$ 存在，极限锥 $\pi_i : \varprojlim D \to D(i)$。

对这个表示对象 $X$，$\operatorname{Hom}_{\mathcal{C}}(X, \varprojlim D)$ 到锥的集合

$$\operatorname{Cone}(X, D) := \Bigl\{ (f_i)_{i \in I} \in \prod_{i} \operatorname{Hom}(X, D(i)) : D(u) \circ f_i = f_j \ (u : i \to j) \Bigr\}$$

的映射 $g \mapsto (\pi_i \circ g)_i$ 是双射——这正是 `def.limit` 中的泛性质（每个以 $X$ 为顶点的锥唯一地通过 $\varprojlim D$ 分解）。另一方面，在 `def.category-of-sets` 中，$\mathbf{Set}$ 中图 $h^{X} \circ D : I \to \mathbf{Set}$（$h^{X} = \operatorname{Hom}(X, -)$）的极限就是相容元素族

> 续见 proofs/imp.representable-preserves-limits.2.md
