# 用全序性反射比较关系
`imp.total-order-embedding` · 推出 · strong 边 · 根 `../`

`def.poset` 偏序集 + `def.order-iso` 序同构 + `def.total-order` 全序集 + `def.order-preserving` 保序映射 → `prop.total-order-embedding` 全序集上的保序单射

两侧的序都记作 $\le$，相应的严格序记作 $<$。限制陪域到像后，$f$ 是保序双射。若 $f(x)\le f(y)$ 却没有 $x\le y$，全序性给出 $y<x$。于是 $f(y)\le f(x)$，反对称性迫使两像相等，与单射性矛盾。故逆映射也保序。
