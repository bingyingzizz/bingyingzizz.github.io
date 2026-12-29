# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

最后，设从两个基本群到群 $H$ 的同态在 $G$ 上相容。由融合自由积的泛性质，它们唯一地延拓为 $h:P\to H$。于是 $h\circ\Psi$ 就是所求的延拓。若 $k:\pi_1(X)\to H$ 也延拓这两个同态，则 $k\circ\bar\Phi=h$，从而 $k=h\circ\Psi$。
