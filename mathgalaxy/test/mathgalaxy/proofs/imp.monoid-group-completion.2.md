# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

**构造。** 取 $M$ 的底集上的自由群 $F$，记 $\iota:M\to F$ 为生成元映射。对 $a,b\in M$ 令
$$r_{a,b}=\iota(a)\iota(b)\iota(ab)^{-1}.$$
取 $N$ 为 $F$ 中包含所有 $r_{a,b}$ 的正规子群的交。这样的正规子群存在，因为 $F$ 本身就是一个。子群的交是子群，且对共轭封闭的子集之交仍对共轭封闭，故 $N$ 正规。由 `prop.quotient-group-construction`，$G(M)=F/N$ 是群，投影 $\pi:F\to G(M)$ 是核为 $N$ 的同态。令 $\eta_M=\pi\circ\iota$

> 续见 proofs/imp.monoid-group-completion.3.md
