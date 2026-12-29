# 取全部有限闭开划分组成逆系统
`imp.stone-profinite` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.profinite` 投射有限空间 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.connected-image-closure` 连通的像与闭包 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.stone-profinite` Stone ⟺ 投射有限

它是单射。不同点 $x,y$ 的连通分量不同，由 `prop.component-clopen`，有闭开集 $K$ 含 $x$ 而不含 $y$，二块划分 $\{K,S\setminus K\}$ 就区分它们。

> 续见 proofs/imp.stone-profinite.5.md
