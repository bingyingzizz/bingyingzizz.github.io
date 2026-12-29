# 交换正单纯形的两个顶点，再分解对径映射
`imp.antipodal-degree` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 + `thm.sphere-homology` 球面的同调 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.simplicial-map-chain` 单纯映射的函子性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.antipodal-degree` 反射与对径映射的度

**作用是乘以负一。** 由 `thm.sphere-homology` 用单纯形边界作出的计算，$\widetilde H_{n-1}(K)\cong\mathbb Z$ 由闭链 $z=\partial[v_0,v_1,\ldots,v_n]$ 生成。把 $\tau$ 看作整个单纯形的单纯自映射，按定向约定，
$$\tau_\#[v_0,v_1,\ldots,v_n]=[v_1,v_0,\ldots,v_n]=-[v_0,v_1,\ldots,v_n].$$
由 `prop.simplicial-map-chain`，$\tau_\#z=\partial\tau_\#[v_0,\ldots,v_n]=-z$。

> 续见 proofs/imp.antipodal-degree.4.md
