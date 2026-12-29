# 按纤维分解映射并检验运算相容性
`imp.first-iso-algebra` · 推出 · strong 边 · 根 `../`

`def.equational-algebra` 由恒等式定义的代数结构 + `def.equivalence-relation` 等价关系 + `prop.quotient-factorization` 商集的泛性质 + `def.algebra-congruence` 代数同余 → `thm.first-iso-algebra` 第一同构定理

把 $f$ 的陪域限制到像，所得满射在每个等价类上取值相同。由商集的泛性质，它唯一地经自然投影分解，诱导满射 $[a]\mapsto f(a)$。两代表元的像相等恰好意味着它们同类，故此映射也单射。上式说明它保持运算。反向映射把每个像点送到其纤维所对应的类，对任意一组像点选取原像，再用同一等式就知反向映射也保持运算。
