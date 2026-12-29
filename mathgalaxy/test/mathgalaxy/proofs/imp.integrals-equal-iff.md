# 在实部、虚部的正负集上分别检验
`imp.integrals-equal-iff` · 推出 · strong 边 · 根 `../`

`prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 + `def.integral-over-set` 集合上的积分 → `prop.integrals-equal-iff` 何时两个函数积分处处相同

令 $h=f-g=u+iv$，其中 $u,v$ 为实值可积函数。按复积分定义，对实部和虚部分别用实积分线性性，第一条等价于对每个可测 $E$ 都有 $\int_E u=\int_E v=0$。

对 $w=u,v$ 分别取 $E=\{w>0\}$ 和 $E=\{w<0\}$，得到 $\int w^+=\int w^-=0$。由非负函数的零积分判据，这四个正负部几乎处处为零。有限个例外零集的并仍是零集，故 $h=0$ 几乎处处，即第三条成立。

> 续见 proofs/imp.integrals-equal-iff.2.md
