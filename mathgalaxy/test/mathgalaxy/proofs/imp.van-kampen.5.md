# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

$$\ell_i=\beta_{i-1}*\alpha_i*\overline{\beta_i}\quad\text{in }L_i.$$
把各自的类按标签映入 $P$，依序相乘得 $W(\alpha)$。由 `lem.path-product`，反向与正向相接可定端缩去。分段的重参数化与原参数之间作线性插值也给出定端同伦，故 $\bar\Phi(W(\alpha))=[\alpha]$，特别地 

> 续见 proofs/imp.van-kampen.6.md
