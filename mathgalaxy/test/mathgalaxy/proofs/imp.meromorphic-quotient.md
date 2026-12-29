# 乘幂消去极点与零点阶数比较
`imp.meromorphic-quotient` · 推出 · strong 边 · 根 `../`

`prop.laurent-singularity` Laurent 主部判别孤立奇点 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.identity` 唯一性定理 → `prop.meromorphic-quotient` 亚纯函数的局部商表示

在全纯点取分母 $1$。若 $a$ 是 $m$ 阶极点，由主部判据，取 $q=(z-a)^m$、$p=qf$ 并把 $p$ 全纯延拓到 $a$，即得所需表示。

反之，在每个表示邻域内，分母的零点没有内部聚点。若分子恒为零，约分后的函数就是零函数。否则，在分母的每一个零点附近，把分子分母各自写成 $(z-a)$ 的非负整数次幂与非零全纯因子的乘积。两幂次相减，结果非负则商全纯，结果为负则是极点。因每一点都有这样的邻域，极点在区域内没有聚点。
