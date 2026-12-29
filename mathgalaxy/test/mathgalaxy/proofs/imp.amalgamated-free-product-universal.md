# 将相容条件改写成自由积同态的核包含全部关系
`imp.amalgamated-free-product-universal` · 推出 · strong 边 · 根 `../`

`def.amalgamated-free-product` 融合自由积 + `prop.free-product-universal` 自由积的约化与泛性质 + `prop.quotient-by-relations` 按关系取商的同态分解判据 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.amalgamated-free-product-universal` 融合自由积的泛性质

沿用 `def.amalgamated-free-product` 的记号。由 `prop.free-product-universal`，$i_A,i_B$ 是群同态。由 `prop.quotient-by-relations`，商映射 $q$ 是满同态，核为 $N$。由群同态保逆元和复合仍为同态，$j_A,j_B$ 是同态，且对任意 $c\in C$，
$$j_A(f(c))\,j_B(g(c))^{-1}=q(i_A(f(c))\,i_B(g(c))^{-1})=1.$$
故 $j_A\circ f=j_B\circ g$。

> 续见 proofs/imp.amalgamated-free-product-universal.2.md
