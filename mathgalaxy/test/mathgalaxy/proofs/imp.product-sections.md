# 在有限测度矩形内用单调类定理，再取递增极限
`imp.product-sections` · 推出 · strong 边 · 根 `../`

`cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.measure-basic` 测度的基本性质 + `prop.section-measurable` 截口可测 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `thm.product-measure-construction` 乘积测度的构造与唯一性 + `prop.product-sigma-generated` 可数积的生成集 → `thm.product-measure-sections` 乘积测度由截口给出

记 $m=\mu\times\nu$，取 $X_k\uparrow X$、$Y_k\uparrow Y$，各项可测且测度有限。令 $R_k=X_k\times Y_k$。由 `prop.section-measurable`，每个积可测集的截口均可测。

**固定 $k$。** 对 $E\in\mathcal M\otimes\mathcal N$ 置 $u_E(x)=\nu((E\cap R_k)_x)$。令 $\mathcal C_k$ 为使 $u_E$ 可测且 $\int_Xu_E\,d\mu=m(E\cap R_k)$ 的所有这类 $E$。

> 续见 proofs/imp.product-sections.2.md
