# 把各点用道路连到基点，从群胚版推出群的推出
`imp.van-kampen-from-groupoid` · 推出 · strong 边 · 根 `../`

`thm.van-kampen-groupoid` 群胚版 van Kampen 定理 + `prop.fundamental-groupoid-functor` 基本群胚的函子性 + `lem.path-product` 道路拼接的算律 + `prop.pi1-group` π₁ 是群 + `prop.induced-homomorphism` 诱导同态 + `def.path-connected` 道路连通 + `ax.choice` 选择公理 + `prop.amalgamated-free-product-universal` 融合自由积的泛性质 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.amalgamated-free-product` 融合自由积 → `thm.van-kampen` van Kampen 定理

**融合自由积。** 以上说明 $\pi_1(X)$ 连同 $u_*,v_*$ 是 $i_*,j_*$ 在群范畴中的推出。由 `prop.amalgamated-free-product-universal`，融合自由积 $\pi_1(U)*_G\pi_1(V)$ 也是同一图的推出，故有唯一的同构 $\theta:\pi_1(U)*_G\pi_1(V)\to\pi_1(X)$ 与两个因子的映射相容。按 `def.amalgamated-free-product`，融合自由积是自由积对正规子群 $N$ 的商。由 

> 续见 proofs/imp.van-kampen-from-groupoid.10.md
