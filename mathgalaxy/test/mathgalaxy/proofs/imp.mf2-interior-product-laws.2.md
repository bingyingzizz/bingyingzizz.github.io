# 按第一列展开交错行列式
`imp.mf2-interior-product-laws` · 推出 · strong 边 · 根 `../`

`def.interior-product` 内乘 + `def.form-on-manifold` 微分形式 + `def.determinant` 行列式 + `prop.det-laplace` Laplace 展开 → `prop.interior-product-laws` 内乘的反导子律与坐标公式

**一形式的外积。** 设 $k\ge1$，$\theta_1,\ldots,\theta_k$ 是一形式。它们的外积作为交错型满足 $(\theta_1\wedge\cdots\wedge\theta_k)(v_1,\ldots,v_k)=\det\bigl(\theta_a(v_b)\bigr)$。取 $v_1=X$，由 `prop.det-laplace` 按第一列展开，得
$$\iota_X(\theta_1\wedge\cdots\wedge\theta_k)=\sum_{a=1}^k(-1)^{a-1}\theta_a(X)\,\theta_1\wedge\cdots\wedge\widehat{\theta_a}\wedge\cdots\wedge\theta_k.$$
取各 $\theta_a$ 为坐标一形式、$X=\partial_i$，即得坐标公式。

> 续见 proofs/imp.mf2-interior-product-laws.3.md
