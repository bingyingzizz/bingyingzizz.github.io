# 借有限积的典范比较同构传递运算
`imp.functor-preserves-monoid-objects` · 推出 · strong 边 · 根 `../`

`def.preserves-limit` 保极限的函子 + `def.monoid-object` 幺半群对象 + `def.group-object` 群对象 + `def.abelian-group-object` 阿贝尔群对象 → `prop.functor-preserves-monoid-objects` 保有限积的函子作用于代数对象

对每个有限积 $P=\prod_j X_j$，投影给出同构 $c_P:F(P)\to\prod_jF(X_j)$，包括空积。把运算 $m:P\to Y$ 送到 $F(m)c_P^{-1}$。因 $c_P$ 按投影定义，任一由分量态射组成的元组经函子及比较同构搬运后，仍是搬运后的分量组成的元组。投影、重复变量和交换因子也如此；复合由函子保持。因此对项的构造归纳，任一复合运算被送到搬运后的复合运算，运算之间的等式仍成立。这适用于幺半群的乘法和单位、群的逆、阿贝尔群的交换律以及环的两种运算，也适用于作用、模和代数的多种对象之间的运算。保持运算的态射同样被送为保持运算的态射，恒等与复合由 $F$

> 续见 proofs/imp.functor-preserves-monoid-objects.2.md
