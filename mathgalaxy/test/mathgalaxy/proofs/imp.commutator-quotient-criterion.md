# 在商群中比较交换子
`imp.commutator-quotient-criterion` · 推出 · strong 边 · 根 `../`

`def.commutator-subgroup` 换位子群 + `def.quotient-group` 商群 + `prop.group-normal-closure` 正规闭包的共轭生成刻画 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 → `prop.commutator-quotient-criterion` 交换商与换位子群

对任意 $g$，展开乘积得 $g[x,y]g^{-1}=[gxg^{-1},gyg^{-1}]$。因此所有交换子的共轭仍是交换子，取 $g=e$ 又遍历原集合。按正规闭包的共轭生成刻画，它们生成的子群就是正规闭包，所以 $[G,G]$ 正规。

在 $G/N$ 中，按商群乘法，$xN$ 与 $yN$ 的交换子是 $[x,y]N$。因为商群投影的核为 $N$，所以 $G/N$ 交换当且仅当每个 $[x,y]\in N$，由生成子群的最小性，这等价于 $[G,G]\subseteq N$。 ∎
