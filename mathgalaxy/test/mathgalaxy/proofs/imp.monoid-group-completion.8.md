# 在自由群中施加乘法关系，再由唯一分解得到函子与伴随
`imp.monoid-group-completion` · 推出 · strong 边 · 根 `../`

`def.free-group-universal` 自由群的泛性质 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-basic` 群的基本性质 + `def.adjoint` 伴随函子 + `def.reflective-subcategory` 反射子范畴 → `prop.monoid-group-completion` 幺半群的群化

**伴随。** 存在与唯一的分解说明
$$\Phi_{M,H}:\operatorname{Hom}_{\mathbf{Grp}}(G(M),H)\to\operatorname{Hom}_{\mathbf{Mon}}(M,U(H)),\qquad h\mapsto U(h)\circ\eta_M$$
是双射。对幺半群同态 $u:M'\to M$ 和群同态 $k:H\to H'$，有
$$\Phi_{M',H'}(k\,h\,G(u))=k\,h\,G(u)\,\eta_{M'}=k\,h\,\eta_M\,u=U(k)\circ\Phi_{M,H}(h)\circ u.$$
所以双射对两个变量都自然，按 `def.adjoint`，$G$ 是 $U$ 的左伴随。$U$ 是满子范畴的含入，故 $\mathbf{Grp}$ 是反射子范畴。
