# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

**延拓。** 设同态 $a:\pi_1(U)\to H$ 和 $b:\pi_1(V)\to H$ 满足 $a\circ i_*=b\circ j_*$。令 $A=a\circ\rho_U$、$B=b\circ\rho_V$，则
$$A\circ\Pi_1(i)=a\circ i_*\circ\rho_W=b\circ j_*\circ\rho_W=B\circ\Pi_1(j).$$
由 `thm.van-kampen-groupoid`，存在唯一函子 $F:\Pi_1(X)\to\mathbf BH$ 使 $F\circ\Pi_1(u)=A$、

> 续见 proofs/imp.van-kampen-from-groupoid.7.md
