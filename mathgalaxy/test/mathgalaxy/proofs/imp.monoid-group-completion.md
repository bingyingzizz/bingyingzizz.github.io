# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

**含入函子。** 群同态 $h$ 满足 $h(e)h(e)=h(e)$，由 `prop.group-basic` 的消去律得 $h(e)=e$，故它也是幺半群同态。反过来，两个群之间的幺半群同态保持乘法，因而是群同态。所以 $U$ 确实定义为函子，并把 $\mathbf{Grp}$ 等同于 $\mathbf{Mon}$ 的满子范畴。

> 续见 proofs/imp.monoid-group-completion.2.md
