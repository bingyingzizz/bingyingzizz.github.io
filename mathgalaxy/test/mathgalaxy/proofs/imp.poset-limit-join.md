# 将锥解释为下界
`imp.poset-limit-join` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.bound` 界与确界 + `def.poset` 偏序集 + `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴 → `prop.poset-limit-join` 偏序集中的极限是确界

由 `prop.preorder-as-category`，把 $P$ 看作范畴时，任意两个对象之间至多有一条态射，所以同起点、同终点的态射自动相等。以 $c$ 为顶点的 $D$ 上的锥因而不附带额外的相容条件，它存在当且仅当对每个 $i$ 都有 $c\preceq D(i)$，即 $c$ 是 $\{D(i)\}$ 的下界，而且这样的锥至多一个。

> 续见 proofs/imp.poset-limit-join.2.md
