# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

**连接道路。** 对每个 $x\in X$ 选一条从 $x_0$ 到 $x$ 的道路 $c_x$。$x\in W$ 时取在 $W$ 中，$x\in U\setminus V$ 时取在 $U$ 中，$x\in V\setminus U$ 时取在 $V$ 中，并取 $c_{x_0}$ 为常值道路。由 `def.path-connected`，每种情形都有这样的道路，由 `ax.choice` 可以同时选取。对 $Y\in\{W,U,V,X\}$ 和 $x\in Y$，道路 $c_x$ 总在 $Y$ 中。

> 续见 proofs/imp.van-kampen-from-groupoid.3.md
