# 将延拓问题沿伴随移到左侧
`imp.right-adjoint-injective` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.projective-object` 投射 / 内射对象 + `def.exact-functor` 正合函子 + `def.abelian-category` 阿贝尔范畴 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 → `prop.right-adjoint-injective` 右伴随保持内射对象

设 $I$ 内射，$i:A\to B$ 单。由`def.adjoint`，给定 $a:A\to RI$ 相当于给定 $a^\sharp:LA\to I$。由于 $Li$ 单，可将它延拓到 $b^\sharp:LB\to I$。伴随双射关于源自然，故对应的 $b:B\to RI$ 满足 $bi=a$。这就是内射性。正合左伴随保持核，阿贝尔范畴中的单态射是自身余核的核，故其像仍是单态射。
