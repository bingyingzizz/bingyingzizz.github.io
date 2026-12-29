# 取全部有限闭开划分组成逆系统
`imp.stone-profinite` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.profinite` 投射有限空间 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.connected-image-closure` 连通的像与闭包 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.stone-profinite` Stone ⟺ 投射有限

于是这是紧空间到 Hausdorff 空间的连续双射，由 `prop.homeomorphism-criteria`，它是同胚。空空间只有空划分，对应的逆极限也为空，结论同样成立。

> 有限闭开划分给出离散商，紧性保证每族相容的分块有公共点。
