# 交换正单纯形的两个顶点，再分解对径映射
`imp.antipodal-degree` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 + `thm.sphere-homology` 球面的同调 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.simplicial-map-chain` 单纯映射的函子性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.antipodal-degree` 反射与对径映射的度

设 $r$ 是沿 $v_0,v_1$ 的垂直平分超平面的反射。原点与 $v_2,\ldots,v_n$ 到 $v_0,v_1$ 的距离都相等，所以它们在这个超平面上。于是 $r$ 是过原点的反射，它交换 $v_0,v_1$，固定其余顶点。$r$ 是线性映射，它在 $|K|$ 上的限制是对换两个顶点的单纯映射 $\tau$ 的几何实现，且 $\rho\circ|\tau|=r\circ\rho$。因此只需计算 $\tau$ 在 $\widetilde H_{n-1}(K)$ 上的作用。

> 续见 proofs/imp.antipodal-degree.3.md
