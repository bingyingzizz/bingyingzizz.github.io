# 由相容定向的三角形基本链计算顶维同调
`imp.eulerchar-inputs` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `def.path-connected` 道路连通 + `def.topological-orientability` 拓扑可定向性 + `thm.rado` Radó 定理 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `prop.h0-components` H₀ 与分支 + `thm.euler-characteristic` Euler 示性数 + `def.genus` 亏格 → `prop.eulerchar-genus` Euler 示性数与亏格

由 `thm.rado` 取有限剖分。由曲面的可定向性和 `lem.triangulated-surface-local`，局部同调给出共边相容的面定向，因此一致定向的面之和生成二次整同调，此群同构于 $\mathbb Z$，故 $b_2=1$，更高次同调为零。每个点所在的开坐标盘道路连通，因而包含在该点的道路分支中。各道路分支都开，若有两个以上，则其中一个与其余分支的并将曲面分离。这与连通性矛盾，故由 `prop.h0-components` 得 $b_0=1$。由 

> 续见 proofs/imp.eulerchar-inputs.2.md
