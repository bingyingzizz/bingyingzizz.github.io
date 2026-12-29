# 取全部有限闭开划分组成逆系统
`imp.stone-profinite` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.profinite` 投射有限空间 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.connected-image-closure` 连通的像与闭包 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.stone-profinite` Stone ⟺ 投射有限

它是满射。给定相容族，任意有限多个划分有公共加细，该加细中所选的非空块含于这些划分中所选块的交，所以所选各块组成具有有限交性质的闭集族。由 `prop.compact-fip`，它们有公共点，这一点的像就是给定的相容族。

> 续见 proofs/imp.stone-profinite.6.md
