# 欧氏空间的 Lebesgue 测度　`def.lebesgue-measure-euclidean`　·　说明
根 `../`

**特例关系（仅指完备化后的 $m$）。** 由 `thm.completion` 第 3 项以及 `prop.lebesgue-euclidean-boxes` 的构造，$m$ 是 $m_B$ 的完备化，因而是 `def.complete-measure`。两者在 Borel 集上的取值相同，但 $m_B$ 的定义域并不完备：中三分 Cantor 集 $C$ 为闭集、测度零（第 $k$ 层区间总长度 $(2/3)^k$）且基数为连续统。对 $n\ge1$，$C^n$ 是 Borel 零集，基数仍为连续统；它的所有子集的个数严格大于连续统（`thm.cantor`），而 $\mathbb R^n$ 的 Borel 集至多连续统多个（由可数基的可数 Borel 运算编码）。故 $C^n$ 有非 Borel 子集。这些子集在完备化之后才全部成为可测零集。
