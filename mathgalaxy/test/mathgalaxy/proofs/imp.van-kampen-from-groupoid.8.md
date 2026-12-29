# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

**唯一性。** 若同态 $k:\pi_1(X)\to H$ 也满足 $k\circ u_*=a$、$k\circ v_*=b$，则函子 $k\circ\rho_X$ 满足 $k\circ\rho_X\circ\Pi_1(u)=k\circ u_*\circ\rho_U=A$，对 $V$ 同理。由 $F$ 的唯一性，$k\circ\rho_X=F$。限制到以 $x_0$ 为基点的闭道路类，得 $k=h$。

> 续见 proofs/imp.van-kampen-from-groupoid.9.md
