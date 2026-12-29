# 把余锥条件转化为生成元之间的关系
`imp.algebra-categories-colimits` · 推出 · strong 边 · 根 `../`

`prop.free-objects-examples` 自由对象的构造 + `def.equational-algebra` 由恒等式定义的代数结构 + `def.limit` 极限/余极限 + `thm.first-iso-algebra` 第一同构定理 + `def.algebra-congruence` 代数同余 → `prop.algebra-categories-colimits` 用生成元与关系构造余极限

任意余锥 $h_i:D(i)\to B$ 唯一确定同态 $F(X)\to B$，它把 $x_{i,a}$ 送到 $h_i(a)$。由于各 $h_i$ 是同态且相容，该同态把两类关系中的每对元素送到同一点。由 `thm.first-iso-algebra`，它的核同余包含所生成的同余，故可把每个类送到任一代表元的像。这样得到的映射保持运算，且因各生成元的类生成 $Q$，它由余锥唯一确定。这正是余极限的泛性质。

离散图中只剩第一类关系，因而从 $Q$ 出发的同态对应于每个对象上任意选取的一族同态，正是余积的泛性质。空图给出 $F(\emptyset)$。

> 续见 proofs/imp.algebra-categories-colimits.4.md
