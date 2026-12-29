# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

$F\circ\Pi_1(v)=B$。令 $h$ 为 $F$ 在以 $x_0$ 为基点的闭道路类上的限制。由两种复合次序的约定，$h([\alpha][\beta])=h([\alpha])h([\beta])$，故 $h:\pi_1(X)\to H$ 是群同态。对 $U$ 中的闭道路类 $\xi$，有 $h(u_*\xi)=A(\xi)=a(\rho_U\xi)=a(\xi)$，故 $h\circ u_*=a$。同理 $h\circ v_*=b$。

> 续见 proofs/imp.van-kampen-from-groupoid.8.md
