# 由非负函数积分的可加性
`imp.L1-vector-space` · 推出 · strong 边 · 根 `../`

`def.integrable` 可积 / L¹ + `prop.nonnegative-integral-linearity` 非负积分的可加性与齐次性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-real` 扩充实值函数的积分 + `def.integral-complex` 复函数的积分 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `prop.L1-vector-space` L¹ 是向量空间

故可积函数对逐点线性组合封闭。先对实值函数证明积分线性。由正负部的定义，若 $h=u-v$ 且 $u,v$ 非负可积，则 $u+h^-=v+h^+$，对两边用非负积分可加性、消去有限量，得 $\int h=\int u-\int v$。写 $f=f^+-f^-$、$g=g^+-g^-$，通过交换正负部分吸收负系数，可将任意实线性组合表示成两个非负可积函数之差；利用上式及非负积分齐次性、可加性，得 $\int(af+bg)=a\int f+b\int g$。

> 续见 proofs/imp.L1-vector-space.3.md
