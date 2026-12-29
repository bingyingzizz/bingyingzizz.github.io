# 用有限相交的坐标盘覆盖曲面，再用横截弧逐盘剖分
`imp.rado-finite-crosscuts` · 推出 · strong 边 · 根 `../`

`lem.lebesgue-number` Lebesgue 数引理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.topological-manifold-with-boundary` 带边拓扑流形 + `prop.topological-manifold-boundary` 带边拓扑流形的内在边界 + `def.compact` 紧 + `thm.jordan-curve` Jordan 曲线定理 + `thm.jordan-schoenflies` Jordan–Schönflies 定理 + `thm.pi1-circle` 圆周的基本群 + `thm.no-retraction-disk` 圆周不是闭圆盘的收缩子空间 + `def.simplicial-complex` 单纯复形 → `thm.rado` Radó 定理

沿每段在该区间连续取辐角，首尾总增量为 $2\pi$，故按 `thm.pi1-circle` 的提升刻画，闭游走绕数为 $1$。在交点细分，把有重复顶点的闭游走逐次拆成更短的闭游走，

> 续见 proofs/imp.rado-finite-crosscuts.27.md
