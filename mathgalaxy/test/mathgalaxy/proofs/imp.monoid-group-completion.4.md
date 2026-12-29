# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

**存在分解。** 给定群 $H$ 和幺半群同态 $f:M\to U(H)$。由 `def.free-group-universal`，存在唯一的群同态 $\tilde f:F\to H$ 使 $\tilde f\circ\iota=f$ 作为映射成立。因为 $f$ 保持乘法，
$$\tilde f(r_{a,b})=f(a)f(b)f(ab)^{-1}=e.$$
由 `lem.group-hom-kernel-normal`，$\ker\tilde f$ 是包含所有 $r_{a,b}$ 的正规子群，所以 $N\subseteq\ker\tilde f$。由 `prop.quotient-group-universal`，存在群同态 $\bar f:G(M)\to H$ 使 $\bar f\circ\pi=\tilde f$，于是 

> 续见 proofs/imp.monoid-group-completion.5.md
