# 用添加形式逆的有限链验证局部化的泛性质
`imp.localization-paths` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 + `def.natural-transformation` 自然变换 → `prop.localization-paths` 小范畴的局部化存在

**路径与关系。** 保留原对象，每个 $w:A\to B$ 属于 $W$ 时添加反向的形式箭头 $w^*:B\to A$。态射先取可复合的有限链，空链为恒等。对链施加三类关系：相邻原箭头用其复合代替，原恒等箭头可删，$w^*w$ 与 $ww^*$ 均可删。取包含这些关系、与两侧拼接相容的最小等价关系，它可由所有这样的关系取交得到。

对每个长度 $n$，链是由对象和箭头组成的有限元组，取值于小集合的有限积。由 `prop.universe-closure`，这样的有限积及其子集仍小。因为 $\mathbb N\in U$，按 $n\in\mathbb N$ 取并仍为小集合。商集是链集的幂集的子集，故仍为 $U$-小集合。

> 续见 proofs/imp.localization-paths.2.md
