# 时间分解与积分基本定理
`imp.de-rham-homotopy` · 推出 · strong 边 · 根 `../`

`prop.pullback-form-manifold` 拉回的光滑性与运算律 + `def.interior-product` 内乘 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.de-rham-pullback` de Rham 上同调的拉回 → `prop.de-rham-homotopy` 光滑同伦公式

把 $F^*\omega$ 唯一写成 $\alpha(t)+\mathrm dt\wedge\beta(t)$，两族形式只含空间微分；$\alpha(t)=F_t^*\omega$，$\beta(t)=i_t^*(\iota_{\partial_t}F^*\omega)$。对 $t$ 积分的系数仍光滑：在每个相对紧坐标小邻域与紧参数区间上，各阶空间偏导数连续有界，反复应用积分号下求导即可。由拉回与外微分交换及分次乘积法则，
$F^*(\mathrm d\omega)=\mathrm d_M\alpha+\mathrm dt\wedge(\partial_t\alpha-\mathrm d_M\beta).$
于是 $\mathrm dK\omega=\int_0^1\mathrm d_M\beta(t)\,\mathrm dt$，

> 续见 proofs/imp.de-rham-homotopy.2.md
