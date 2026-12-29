# 交换正单纯形的两个顶点，再分解对径映射
`imp.antipodal-degree` · 推出 · strong 边 · 根 `../`

`prop.degree-laws` 度的基本性质 + `thm.sphere-homology` 球面的同调 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.simplicial-map-chain` 单纯映射的函子性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.antipodal-degree` 反射与对径映射的度

**任意反射。** 设 $r'$ 是另一个过原点的反射。取正交变换 $A$，把 $r$ 的法向量送到 $r'$ 的法向量，则 $r'=ArA^{-1}$。由 `prop.degree-laws`，$\deg A\cdot\deg A^{-1}=\deg1=1$，所以 $\deg r'=\deg A\cdot\deg r\cdot\deg A^{-1}=-1$。

**对径映射。** $x\mapsto-x$ 是分别反转 $n$ 个坐标的 $n$ 个反射的复合。由度的乘法性，它的度为 $(-1)^n$。∎
