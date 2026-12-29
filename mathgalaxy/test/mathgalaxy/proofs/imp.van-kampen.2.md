# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

集中的同一闭道路经两种包含在 $X$ 中相同，故每个关系元都属于核。核在共轭下封闭，由 `def.normal-subgroup`，它包含这些关系生成的正规子群 $N$。记 $P=(\pi_1(U)*\pi_1(V))/N$，由 `prop.quotient-group-universal` 得到的同态记为 $\bar\Phi:P\to\pi_1(X)$。

> 续见 proofs/imp.van-kampen.3.md
