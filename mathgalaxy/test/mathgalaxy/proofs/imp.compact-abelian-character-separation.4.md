# 在离散商或紧 Lie 商中分离元素
`imp.compact-abelian-character-separation` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `prop.character-cogenerator` 特征标分离点 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.circle-group-divisible` 圆群可除 → `lem.compact-abelian-character-separation` 紧交换群的连续特征标分离点

若 $y\notin L^0$，则 $L/L^0$ 是离散阿贝尔群，$y+L^0$ 非零。再次由 `prop.character-cogenerator` 及 $\mathbb Q/\mathbb Z\to\mathbb T$ 的上述嵌入得到 $L$ 上分离 $y$ 的连续特征标。若 $0\ne y\in L^0$，由 `lem.connected-abelian-lie-coordinates`，$L^0$ 是有限维环面，故至少有一个圆群坐标在 $y$ 处不等于 $1$。由 `prop.circle-group-divisible`，圆群作为阿贝尔群可除；由 `thm.pid-injective-divisible`，它是内射整数

> 续见 proofs/imp.compact-abelian-character-separation.5.md
