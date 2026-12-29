# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

**定端同伦不变。** 按 `def.path-homotopy`，对定端同伦 $H:I^2\to X$，用两个开集的原像覆盖参数方块，取小方格直径小于 Lebesgue 数的网格。每格像落在一个标签内。给每个顶点按上段规则选连接道路，左右边界顶点都取常值。每条有向边用起点连接道路

> 续见 proofs/imp.van-kampen.11.md
