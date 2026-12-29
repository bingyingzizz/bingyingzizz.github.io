# 环域上的 Cauchy 积分公式 + 两个几何级数 $\implies$ Laurent 展开
`imp.laurent` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.geometric-series` 几何级数 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.laurent` Laurent 展开定理

**收敛与唯一性。** 对环域内任意非空紧集，取两圆将其严格夹在中间。两个公比的模在紧集上都有严格小于一的统一上界。首项和被展开函数在相应积分路径上有界，路径长度有限，所以积分后的两列级数也各有收敛的几何优级数。反之，对任一在紧集上一致收敛的 Laurent 展开，在系数积分中逐项代入。令 $\zeta=a+\rho e^{it}$，由非零整数频率的指数函数在一周期内积分为零，只有指定幂次贡献其系数，故展开唯一。

∎
