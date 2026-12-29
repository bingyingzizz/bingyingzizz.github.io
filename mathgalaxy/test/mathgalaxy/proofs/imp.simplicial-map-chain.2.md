# 区分像顶点互异、恰重一次和多重退化
`imp.simplicial-map-chain` · 推出 · strong 边 · 根 `../`

`def.simplicial-map` 单纯映射 + `prop.product-continuity` 积拓扑的坐标判据 + `def.simplicial-boundary` 边缘算子 + `prop.simplicial-homology-classes` 单纯同调类相等的判据 → `prop.simplicial-map-chain` 单纯映射的函子性

若 $p$ 维单形的像维数至多为 $p-2$，则每个面也退化，两边均为零。余下情况恰有一对像相等，位置为 $i<j$。只有删去 $i$ 或 $j$ 的项可能非零，两列相差 $j-i-1$ 次相邻交换，而 $(-1)^i(-1)^{j-i-1}+(-1)^j=0$。故两项相消。

链映射保持闭链，且当 $z-z^{\prime}=\partial c$ 时，两像之差是 $\partial f_\#c$，由 `prop.simplicial-homology-classes` 可过商。复合时一旦退化，后续仍退化，否则重排符号相乘。恒等映射保持所有生成元，结论随即传到同调。
