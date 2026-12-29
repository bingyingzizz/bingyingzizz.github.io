# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

$\rho_Y:\Pi_1(Y)\to\mathbf B\pi_1(Y,x_0)$ 是函子。因 $c_{x_0}$ 是常值道路，$\rho_Y$ 在以 $x_0$ 为基点的闭道路类上是恒等映射。各空间用的是同一族 $c_x$，所以 $\rho_Y$ 与包含映射相容，例如 $u_*\circ\rho_U=\rho_X\circ\Pi_1(u)$ 和 $i_*\circ\rho_W=\rho_U\circ\Pi_1(i)$。

> 续见 proofs/imp.van-kampen-from-groupoid.6.md
