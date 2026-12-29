# 在有限测度矩形内用单调类定理，再取递增极限
`imp.product-sections` · 推出 · strong 边 · 根 `../`

`cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.measure-basic` 测度的基本性质 + `prop.section-measurable` 截口可测 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `thm.product-measure-construction` 乘积测度的构造与唯一性 + `prop.product-sigma-generated` 可数积的生成集 → `thm.product-measure-sections` 乘积测度由截口给出

若 $E_n\in\mathcal C_k$ 单调趋于 $E$，则 $u_{E_n}\to u_E$ 且 $m(E_n\cap R_k)\to m(E\cap R_k)$。递增时用测度的下连续性，递减时用上连续性，因为 $\nu(Y_k)$ 和 $m(R_k)$ 均有限。由 `prop.measurable-closure`，$u_E$ 可测。又 $0\le u_{E_n}\le\nu(Y_k)\mathbf1_{X_k}$，右端可积，由控制收敛定理可在积分等式中取极限。因此 $\mathcal C_k$ 是单调类。由 `cor.algebra-monotone-class` 和 `prop.product-sigma-generated`，

> 续见 proofs/imp.product-sections.4.md
