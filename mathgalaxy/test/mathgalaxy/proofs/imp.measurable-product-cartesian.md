# 用柱集检验分量可测性，再应用于复平面
`imp.measurable-product-cartesian` · 推出 · strong 边 · 根 `../`

`thm.arbitrary-product` 任意族笛卡尔积存在 + `def.product-sigma` 积 σ-代数 + `prop.measurable-criterion` 可测性的两条判定准则 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 → `prop.measurable-product-and-realimag` 积空间与实虚部

由任意积的构造，$Y=\prod_\alpha Y_\alpha$ 的点是逐指标选取坐标的函数。积 $\sigma$-代数由柱集 $\pi_\alpha^{-1}(E_\alpha)$（$E_\alpha\in\mathcal N_\alpha$）生成，故每个投影可测。若 $f$ 可测，则复合 $f_\alpha=\pi_\alpha\circ f$ 可测。反之，若各分量可测，则每个柱集的原像
$$f^{-1}(\pi_\alpha^{-1}(E_\alpha))=f_\alpha^{-1}(E_\alpha)$$
都可测，故由生成元判据，$f$ 可测。
将复平面按实部、虚部等同于实平面。每个开矩形都是可测柱集的交，且有理端点的开矩形构成可数基，故任意开集都属于两个实轴

> 续见 proofs/imp.measurable-product-cartesian.2.md
