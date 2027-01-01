# 估计嵌套面重心的距离
`imp.subdivision-mesh` · 推出 · strong 边 · 根 `../`

`def.barycentric-subdivision` 重心重分 + `def.convex-combination` 凸组合 + `def.simplicial-complex` 单纯复形 → `lem.subdivision-mesh` 重分网径估计

$K^{(1)}$ 的单形对应严格链 $F_1\subsetneq\cdots\subsetneq F_k$，实现为各面重心的凸包，含于 $|F_k|$。

**直径。** 若 $F\subset G$ 的顶点数为 $a<b$，则 $b_G$ 是 $b_F$ 与其余顶点平均值的`def.convex-combination`，权为 $a/b$ 和 $1-a/b$。二者都在 $|G|$ 中，故 $b_F,b_G$ 之距至多为 $|G|$ 直径的 $1-a/b\le d/(d+1)$ 倍。任意两点之差是顶点差的凸组合（两组重心坐标两两相乘），故直径由顶点对控制。零维时直径本来就是零。重分后顶点仍按同一规则放在重心，维数仍为 $d$，故可反复使用。
