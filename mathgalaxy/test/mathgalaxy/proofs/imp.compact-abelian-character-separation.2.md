# 在离散商或紧 Lie 商中分离元素
`imp.compact-abelian-character-separation` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `prop.character-cogenerator` 特征标分离点 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 → `lem.compact-abelian-character-separation` 紧交换群的连续特征标分离点

若 $0\ne x\in H$，取不含 $x$ 的单位元开邻域，在其中取上述 $N$。商 $H/N$ 是紧的连通交换 Lie 群，由 `lem.connected-abelian-lie-coordinates` 它是有限维环面。因为 $x+N$ 非零，至少有一个圆群坐标不等于 $1$。拉回这一坐标得到 $H$ 上的连续特征标。

> 续见 proofs/imp.compact-abelian-character-separation.3.md
