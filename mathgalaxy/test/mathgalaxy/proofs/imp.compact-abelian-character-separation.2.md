# 在离散商或紧 Lie 商中分离元素
`imp.compact-abelian-character-separation` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `prop.character-cogenerator` 特征标分离点 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.circle-group-divisible` 圆群可除 → `lem.compact-abelian-character-separation` 紧交换群的连续特征标分离点

若 $x\notin H$，则 $x+H$ 是离散群 $K/H$ 的非零元素。由 `prop.character-cogenerator`，有到 $\mathbb Q/\mathbb Z$ 的同态在该元素上非零。将其与 $t+\mathbb Z\mapsto e^{2\pi it}$ 复合，再沿商映射拉回，即得连续特征标。

> 续见 proofs/imp.compact-abelian-character-separation.3.md
