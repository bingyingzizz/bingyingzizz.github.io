# 把每一步交换子条件移到上中心列
`imp.central-series-test` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `prop.centralizer-subgroup` 中心化子是子群 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 + `def.nilpotent-group` 幂零群 + `prop.quotient-group-construction` 商群乘法与自然投影 → `prop.central-series-test` 上下中心列判据

任意群 $Q$ 的中心 $Z(Q)=C_Q(Q)$ 是整个群的中心化子，因而是子群。对 $z\in Z(Q)$ 和 $q\in Q$ 有 $qzq^{-1}=z$，故中心正规。由子群对应定理，从平凡正规子群出发，每次取商群中心的原像，归纳可知 $Z_i$ 都在 $G$ 中正规，所以上中心列定义良好。

对任意 $H\le G$，有
$$H\le Z_{j+1}\iff [G,H]\le Z_j.$$
事实上，左边表示每个 $h\in H$ 在 $G/Z_j$ 中的像都与每个 $g$ 的像交换，由商群投影的核恰为 $Z_j$，这等价于 $[g,h]\in Z_j$。由生成子群的最小性，这等价于这些交换子生成的子群包含于 $Z_j$。

> 续见 proofs/imp.central-series-test.2.md
