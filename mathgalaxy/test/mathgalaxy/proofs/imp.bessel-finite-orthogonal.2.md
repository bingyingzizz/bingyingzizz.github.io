# 有限正交和的余项与最佳逼近
`imp.bessel-finite-orthogonal` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.orthonormal-set` 完备标准正交族 + `def.inner-product` 内积 + `def.bound` 界与确界 + `def.net` 网 + `def.topological-convergence` 极限（滤子/网） → `thm.bessel-parseval` Bessel 与 Parseval

若 (1) 成立，给定 $\varepsilon>0$，有某个有限支撑的线性组合 $z$ 满足 $\|x-z\|<\varepsilon$。对包含该支撑的所有 $J$，有 $\|x-z\|^2=\|x-P_Jx\|^2+\|P_Jx-z\|^2$，故 (3) 成立。反之 (3) 直接给出稠密张成，即 (1)。整个论证只用有限和及其逼近，不要求另取空间的完备化。
