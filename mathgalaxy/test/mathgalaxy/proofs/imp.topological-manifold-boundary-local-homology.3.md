# 在球与半球中计算局部相对同调
`imp.topological-manifold-boundary-local-homology` · 推出 · strong 边 · 根 `../`

`def.topological-manifold-with-boundary` 带边拓扑流形 + `def.local-homology` 局部同调群 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 → `prop.topological-manifold-boundary` 带边拓扑流形的内在边界

同一点的局部群与图卡无关，因顶次一边为 $\mathbb Z$、另一边为零，同一点不可能有两种不同类型的图卡。内部点附近取开球图卡，故内部开且自身是无边拓扑流形。边界为其补集而闭；每张图卡将其中的边界点恰映到半空间末坐标为零处，限制图卡便给出 $\mathbb R^{n-1}$ 中开集的局部模型。Hausdorff 性与第二可数性由子空间继承，故边界是无边拓扑流形。
