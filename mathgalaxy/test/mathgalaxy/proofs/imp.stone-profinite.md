# 取全部有限闭开划分组成逆系统
`imp.stone-profinite` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.profinite` 投射有限空间 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.connected-image-closure` 连通的像与闭包 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.stone-profinite` Stone ⟺ 投射有限

**投射有限空间是 Stone 空间。** 有限离散空间紧且 Hausdorff，由 `prop.chaus-limits`，它们的逆极限也紧且 Hausdorff。由 `prop.connected-image-closure`，非空连通子集在每个坐标上的像连通，在离散空间中只有一点，故该子集自身也只有一点。所以逆极限完全不连通。

> 续见 proofs/imp.stone-profinite.2.md
