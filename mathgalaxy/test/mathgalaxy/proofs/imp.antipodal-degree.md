# 交换正单纯形的两个顶点，再分解对径映射
`imp.antipodal-degree` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 + `thm.sphere-homology` 球面的同调 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.simplicial-map-chain` 单纯映射的函子性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.antipodal-degree` 反射与对径映射的度

**一个特殊的反射。** 取 $\mathbb R^n$ 中以原点为中心、顶点 $v_0,\ldots,v_n$ 都在 $S^{n-1}$ 上的正 $n$ 维单纯形。例如可取 $\mathbb R^{n+1}$ 的标准基向量，平移后投到坐标和为零的超平面，再作伸缩。记它的边界复形为 $K$。从原点出发的径向投影 $\rho:|K|\to S^{n-1}$ 是连续双射，$|K|$ 紧而球面是 Hausdorff 空间，由 `prop.homeomorphism-criteria`，$\rho$ 是同胚。

> 续见 proofs/imp.antipodal-degree.2.md
