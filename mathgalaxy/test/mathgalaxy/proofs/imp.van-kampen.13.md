# 分解闭道路并核对同伦关系
`imp.van-kampen` · 推出 · strong 边 · 根 `../`

`prop.free-product-universal` 自由积的约化与泛性质 + `def.fundamental-group` 基本群 + `def.path-connected` 道路连通 + `lem.lebesgue-number` Lebesgue 数引理 + `def.path-homotopy` 道路同伦 + `def.normal-subgroup` 正规子群 + `lem.path-product` 道路拼接的算律 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.induced-homomorphism` 诱导同态 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 → `thm.van-kampen` van Kampen 定理

的网格路径开始，每次把相邻的向右、向上两步换成向上、向右两步。每次只用一个小格的等式，乘积不变。把先向右、后向上的步对（不必相邻）计数。每次交换使这一数目减少一，有限次后得到沿左边向上再沿顶边向右的路径。两侧竖边元素都

> 续见 proofs/imp.van-kampen.14.md
