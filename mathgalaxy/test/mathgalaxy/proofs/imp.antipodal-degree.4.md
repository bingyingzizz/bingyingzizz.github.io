# 交换正单纯形的两个顶点，再分解对径映射
`imp.antipodal-degree` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 + `thm.sphere-homology` 球面的同调 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.simplicial-map-chain` 单纯映射的函子性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.antipodal-degree` 反射与对径映射的度

**换到奇异同调。** 取顶点的一个全序。$\tau$ 把按此全序给出的仿射奇异单形，送到按搬运后的全序给出的仿射奇异单形。由 `thm.simplicial-singular-comparison`，比较同构与顶点排序无关，所以 $|\tau|$ 在奇异同调上的作用与 $\tau_*$ 一致。比较同构保持增广，故 $n=1$ 时对约化零次同调同样适用。于是 $\deg(r|_{S^{n-1}})=-1$。

> 续见 proofs/imp.antipodal-degree.5.md
