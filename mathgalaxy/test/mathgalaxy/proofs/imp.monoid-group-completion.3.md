# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

。由 $r_{a,b}\in N$ 得 $\eta_M(a)\eta_M(b)=\eta_M(ab)$。取 $a=b=1$ 并消去一个因子，得 $\eta_M(1)=e$。因此 $\eta_M$ 是幺半群同态。

> 续见 proofs/imp.monoid-group-completion.4.md
