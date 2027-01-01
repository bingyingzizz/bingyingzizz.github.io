# 测地变分与法坐标下的度量展开
`imp.gauss-lemma` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `lem.normal-coord-euclidean` 法坐标的欧氏性 → `lem.gauss-lemma` Gauss 引理

先说明定义域和光滑性：给定指数映射定义域内的初速度，极大测地线在时刻一稍后的一个时刻仍有定义。由 `prop.geodesic-existence` 的局部一致存在时间与初值光滑依赖，将从零到时刻一的紧时间段细分为有限个短区间，逐段选择局部解的初值邻域；连续依赖使附近初速度在每个短区间内仍落在下一初值邻域。有限复合得到时刻一端点对附近初速度的光滑依赖。因此定义域是开集，指数映射光滑。由 `prop.geodesic-existence` 的缩放公式及极大解的唯一性，若 $v\in\operatorname{Dom}(\exp_p)$ 且 $0\le t\le1$，则 $tv\in\operatorname{Dom}(\exp_p)$ 且 $\exp_p(tv)=\gamma_v(t)$（零初速

> 续见 proofs/imp.gauss-lemma.2.md
