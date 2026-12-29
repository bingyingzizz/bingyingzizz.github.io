# 用有限相交的坐标盘覆盖曲面，再用横截弧逐盘剖分
`imp.rado-finite-crosscuts` · 推出 · strong 边 · 根 `../`

`lem.lebesgue-number` Lebesgue 数引理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.topological-manifold-with-boundary` 带边拓扑流形 + `prop.topological-manifold-boundary` 带边拓扑流形的内在边界 + `def.compact` 紧 + `thm.jordan-curve` Jordan 曲线定理 + `thm.jordan-schoenflies` Jordan–Schönflies 定理 + `thm.pi1-circle` 圆周的基本群 + `thm.no-retraction-disk` 圆周不是闭圆盘的收缩子空间 + `def.simplicial-complex` 单纯复形 → `thm.rado` Radó 定理

可。拼成的映射固定边界。若漏掉内点，从该点向边界作径向投影并与映射复合，就得圆盘到边界的收缩，与 `thm.no-retraction-disk` 矛盾。故两盘填满原盘。

> 续见 proofs/imp.rado-finite-crosscuts.9.md
