# 用一次项系数构造平衡映射，检出乘法映射的核
`imp.torsionfree-not-flat` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.torsion-free-module` 无挠模 + `prop.flat-equivalences` 平坦的等价说法 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `ex.torsionfree-not-flat` 无挠但不平坦

**无挠。** 由 `prop.polynomial-ring-domain`，$k[y]$ 是整环。再由 `prop.polynomial-over-domain`，$R=k[y][x]$ 是整环。因此非零多项式与 $I$ 中非零元素的乘积仍非零，$I$ 无挠。

**不平坦。** 若 $I$ 平坦，则由 `prop.flat-equivalences` 的理想判据，乘法映射 $I\otimes_R I\to I$ 应是单射。它把 $t=x\otimes y-y\otimes x$ 送到 $xy-yx=0$，故只需证明 $t\ne0$。

> 续见 proofs/imp.torsionfree-not-flat.2.md
