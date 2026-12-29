# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

**分解闭道路。** 对闭道路 $\alpha:I\to X$，由 `cor.heine-borel` 知 $I$ 与 $I^2$ 都紧。对区间的开覆盖 $\{\alpha^{-1}U,\alpha^{-1}V\}$ 用 Lebesgue 数引理。按小于该数的网格细分并将各段线性重参数化到单位区间，得到 $\alpha_i$，为每段选一个包含其像的标签 

> 续见 proofs/imp.van-kampen.4.md
