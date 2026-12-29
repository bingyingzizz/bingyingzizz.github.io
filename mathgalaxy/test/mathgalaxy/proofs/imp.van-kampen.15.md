# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

因此 $\Psi([\alpha])=W(\alpha)$ 良定义。拼接处取常值连接道路便知它是同态。上面已证 $\bar\Phi\Psi=1$。完全落在一个标签中的闭道路可只取一段，故 $\Psi\bar\Phi$ 固定两个因子的像。它们生成 $P$，所以两同态互逆。商映射的核恰为 $N$，于是 $\ker\Phi=N$。

> 续见 proofs/imp.van-kampen.16.md
