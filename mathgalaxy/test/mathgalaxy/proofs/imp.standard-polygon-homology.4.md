# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

**相对链。** 令 $G$ 为原边界的像，即 $m$ 条圈共用一个点。上述细分也给出圆盘 $D$ 的剖分。商映射在不完全落于边界的单形与不完全落于 $G$ 的单形间给出一一对应，并且保留未被模去的面，故
$$C_*(D)/C_*(\partial D)\cong C_*(X)/C_*(G).$$
可按包含链的维数给重心顶点排序，同维者任意打破平局，商映射在每个单形上保持此序。由 `thm.simplicial-singular-comparison` 的相对版本，上式也计算奇异相对同调

> 续见 proofs/imp.standard-polygon-homology.5.md
