# 用光滑单位分解加权局部内积
`imp.mf-bundle-metric` · 推出 · strong 边 · 根 `../`

`def.vector-bundle` 向量丛 + `def.bundle-section` 丛的截面 + `def.inner-product` 内积 + `thm.smooth-partition-unity` 光滑单位分解 + `def.riemannian-metric` Riemann 度量 + `def.fiber-metric` 纤维度量 → `prop.bundle-metric` 纤维度量的存在性

$\sum_\alpha\rho_\alpha(p)=1$ 保证至少一项严格为正。因此 $g_p$ 正定。取 $E=TM$，按黎曼度量的定义即得切丛上的特例。

> 这种拼接利用了正定内积的凸性。满足 $J^2=-I$ 的 $J$ 与 $-J$ 的平均为零，辛形式与其相反数的平均也会退化。即使 $\mathrm d\omega=0$，非常数权重还可能使 $\mathrm d(\rho\omega)=\mathrm d\rho\wedge\omega$ 非零。
