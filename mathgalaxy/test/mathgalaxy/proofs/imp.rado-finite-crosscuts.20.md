# 用有限相交的坐标盘覆盖曲面，再用横截弧逐盘剖分
`imp.rado-finite-crosscuts` · 推出 · strong 边 · 根 `../`

`lem.lebesgue-number` Lebesgue 数引理 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.topological-manifold-with-boundary` 带边拓扑流形 + `prop.topological-manifold-boundary` 带边拓扑流形的内在边界 + `def.compact` 紧 + `thm.jordan-curve` Jordan 曲线定理 + `thm.jordan-schoenflies` Jordan–Schönflies 定理 + `thm.pi1-circle` 圆周的基本群 + `thm.no-retraction-disk` 圆周不是闭圆盘的收缩子空间 + `def.simplicial-complex` 单纯复形 → `thm.rado` Radó 定理

所得有限串弧即使彼此有无限多个交点，也可取出简单弧。逐段接长已取出的简单弧，每次按新段的走向取它与已有弧的最后一个交点（紧性保证存在），保留旧

> 续见 proofs/imp.rado-finite-crosscuts.21.md
