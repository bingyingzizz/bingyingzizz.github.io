# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

**函子。** 对幺半群同态 $u:M\to M'$，把已证的分解用于 $\eta_{M'}\circ u$，得到唯一的群同态 $G(u):G(M)\to G(M')$，满足
$$G(u)\circ\eta_M=\eta_{M'}\circ u.$$
要使各 $\eta_M$ 自然，$G(u)$ 只能这样取。恒等同态满足 $u=1_M$ 时的等式，故 $G(1_M)=1_{G(M)}$。若 $v:M'\to M''$，则
$$G(v)G(u)\eta_M=G(v)\eta_{M'}u=\eta_{M''}vu,$$
由唯一性得 $G(v)G(u)=G(vu)$。

> 续见 proofs/imp.monoid-group-completion.8.md
