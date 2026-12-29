# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

**群作为单对象群胚。** 对群 $H$，令 $\mathbf B H$ 为只有一个对象的群胚，态射是 $H$ 的元素，复合规定为 $k\circ h:=hk$，右端是 $H$ 中的乘积。这与 $[\beta]\circ[\alpha]=[\alpha*\beta]$ 的次序一致。群同态 $H\to H'$ 就是函子 $\mathbf BH\to\mathbf BH'$。

> 续见 proofs/imp.van-kampen-from-groupoid.4.md
