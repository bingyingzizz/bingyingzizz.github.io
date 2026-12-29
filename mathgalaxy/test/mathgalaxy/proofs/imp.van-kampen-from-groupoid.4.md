# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

对 $Y\in\{W,U,V,X\}$ 和 $Y$ 中从 $x$ 到 $y$ 的道路 $\sigma$，令
$$\rho_Y([\sigma])=[c_x*\sigma*\overline{c_y}]\in\pi_1(Y,x_0).$$
由 `lem.path-product`，它良定义。对从 $y$ 到 $z$ 的道路 $\tau$，中间的 $\overline{c_y}*c_y$ 可消去，故 $\rho_Y([\sigma*\tau])=\rho_Y([\sigma])\rho_Y([\tau])$。所以 

> 续见 proofs/imp.van-kampen-from-groupoid.5.md
