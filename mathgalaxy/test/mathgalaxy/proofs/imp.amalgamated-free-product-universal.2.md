# 将相容条件改写成自由积同态的核包含全部关系
`imp.amalgamated-free-product-universal` · 推出 · strong 边 · 根 `../`

`def.amalgamated-free-product` 融合自由积 + `prop.free-product-universal` 自由积的约化与泛性质 + `prop.quotient-by-relations` 按关系取商的同态分解判据 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.amalgamated-free-product-universal` 融合自由积的泛性质

由自由积的泛性质，$u,v$ 唯一延拓为同态 $w:A*B\to H$。相容条件给出
$$w(i_A(f(c))\,i_B(g(c))^{-1})=u(f(c))\,v(g(c))^{-1}=1_H.$$
因而 $w$ 在关系集 $S$ 上恒取单位元。由上述分解判据，存在唯一同态 $h$ 使 $h\circ q=w$。分别与 $i_A,i_B$ 复合便得到要求的等式。

若另一同态 $h'$ 也满足这两个等式，则 $h'\circ q$ 同样延拓 $u,v$，只能等于 $w$，故 $h'=h$。按 `def.fibered-product`，这给出了推出。
