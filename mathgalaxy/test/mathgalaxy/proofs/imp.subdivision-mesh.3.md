# 按重心坐标分层，再估计嵌套面重心的距离
`imp.subdivision-mesh` · 推出 · strong 边 · 根 `../`

`def.barycentric-subdivision` 重心重分 + `def.convex-combination` 凸组合 + `def.simplicial-complex` 单纯复形 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 → `lem.subdivision-mesh` 重分网径估计

**直径。** 若 $F\subset G$ 的顶点数为 $a<b$，则 $b_G$ 是 $b_F$ 与其余顶点平均值的`def.convex-combination`，权为 $a/b$ 和 $1-a/b$。二者重心之距至多为原单形直径的 $1-a/b\le d/(d+1)$ 倍。任意两点之差是顶点差的凸组合（两组重心坐标两两相乘），故直径由顶点对控制。零维时直径本来就是零。
