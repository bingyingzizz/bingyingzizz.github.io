# 在实部、虚部的正负集上分别检验
`imp.integrals-equal-iff` · 推出 · strong 边 · 根 `../`

`prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `def.integral-real` 扩充实值函数的积分 + `def.integral-over-set` 集合上的积分 → `prop.integrals-equal-iff` 何时两个函数积分处处相同

反过来，若第三条成立，则对任一可测 $E$，$\mathbf1_E u^\pm,\mathbf1_E v^\pm$ 均几乎处处为零，由同一判据知它们的积分都为零，故第一条成立。最后，对 $|h|$ 应用零积分判据，立即得到第二条与第三条等价。
