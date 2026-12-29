# 在有限测度矩形内用单调类定理，再取递增极限
`imp.product-sections` · 推出 · strong 边 · 根 `../`

`cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.measure-basic` 测度的基本性质 + `prop.section-measurable` 截口可测 + `prop.measurable-closure` 可测函数的封闭性 + `thm.termwise-integration` 逐项积分 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `thm.product-measure-construction` 乘积测度的构造与唯一性 + `prop.product-sigma-generated` 可数积的生成集 → `thm.product-measure-sections` 乘积测度由截口给出

**令 $k\to\infty$。** 由下连续性，$\nu((E\cap R_k)_x)\uparrow\nu(E_x)$，故极限可测。单调收敛给出

$$\int_X\nu(E_x)\,d\mu=\lim_k m(E\cap R_k)=m(E).$$

横截口的证明只须把 $u_E$ 换为 $y\mapsto\mu((E\cap R_k)^y)$，相应的控制函数为 $\mu(X_k)\mathbf1_{Y_k}$。
