# 构造到交换群的态射集的自然双射
`imp.abelianization` · 推出 · strong 边 · 根 `../`

`prop.commutator-quotient-criterion` 交换商与换位子群 + `prop.quotient-group-universal` 商群的泛性质 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 + `def.adjoint` 伴随函子 → `prop.abelianization` 交换化

对同态 $u:H\to G$，由于 $u([x,y])=[u(x),u(y)]$，可诱导 $u^{\mathrm{ab}}:H^{\mathrm{ab}}\to G^{\mathrm{ab}}$，满足 $u^{\mathrm{ab}}\pi_H=\pi_Gu$。恒等和复合由唯一性保持。再取交换群间的同态 $v:A\to B$，则 $(v\bar f u^{\mathrm{ab}})\pi_H=vfu$。由唯一性，这正是 $vfu$ 对应的同态，故双射对两个变量都自然。这正是交换化函子左伴随于含入函子的条件。

> 换位子被送到单位元，万有性质给出自然双射。
