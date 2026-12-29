# 在球与半球中计算局部相对同调
`imp.topological-manifold-boundary-local-homology` · 推出 · strong 边 · 根 `../`

`def.topological-manifold-with-boundary` 带边拓扑流形 + `def.local-homology` 局部同调群 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 → `prop.topological-manifold-boundary` 带边拓扑流形的内在边界

取图卡，把指定点平移至原点。由于单点闭，对图卡中的充分小开球（若在半空间边界则取相对开半球）及全空间使用 `thm.excision`，局部同调可在这个球或半球内计算。两者均可缩。内部点的去原点球径向形变收缩到 $S^{n-1}$；由 `cor.contractible-pair-homology`、`thm.homotopy-invariance` 和 `thm.sphere-homology`，相对群只在 $n$ 次为 $\mathbb Z$，零次为零（去原点子空间非空），包括 $n=1$ 时的 $S^0$。边界点的去原点相对开半球可沿线段收缩到一个末坐标严格正的内点：除起点外的线

> 续见 proofs/imp.topological-manifold-boundary-local-homology.2.md
