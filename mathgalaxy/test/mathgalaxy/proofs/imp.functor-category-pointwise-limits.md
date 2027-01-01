# 逐对象泛性质组装自然变换
`imp.functor-category-pointwise-limits` · 推出 · strong 边 · 根 `../`

`def.functor-category` 函子范畴 + `def.limit` 极限/余极限 + `def.natural-transformation` 自然变换 + `prop.limit-cone-unique` 极限锥之间的唯一同构 → `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限

逐对象取极限锥 $p_{j,X}:L(X)\to F(j)(X)$。对 $u:X\to Y$，各复合 $F(j)(u)p_{j,X}$ 组成到图 $F(-)(Y)$ 的锥，因而唯一诱导 $L(u):L(X)\to L(Y)$，使 $p_{j,Y}L(u)=F(j)(u)p_{j,X}$。恒等与复合满足同一组等式，由唯一性知 $L$ 是函子，各 $p_j$ 为自然变换，且组成图 $F$ 上的锥。

> 续见 proofs/imp.functor-category-pointwise-limits.2.md
