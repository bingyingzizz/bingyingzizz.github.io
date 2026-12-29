# 在有限测度矩形内用单调类定理，再取递增极限
`imp.product-sections` · 推出 · strong 边 · 根 `../`

`cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.measure-basic` 测度的基本性质 + `prop.section-measurable` 截口可测 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `thm.product-measure-construction` 乘积测度的构造与唯一性 + `prop.product-sigma-generated` 可数积的生成集 → `thm.product-measure-sections` 乘积测度由截口给出

若 $E=A\times B$，则 $u_E=\nu(B\cap Y_k)\mathbf1_{A\cap X_k}$，积分等式就是 `thm.product-measure-construction` 的矩形公式。有限不交并的截口仍是不交并，故截口测度相加。由 `thm.termwise-integration` 的有限和情形，$\mathcal C_k$ 包含矩形的有限不交并所成的集合代数。

> 续见 proofs/imp.product-sections.3.md
