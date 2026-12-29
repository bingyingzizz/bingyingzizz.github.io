# 取全部有限闭开划分组成逆系统
`imp.stone-profinite` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.profinite` 投射有限空间 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.connected-image-closure` 连通的像与闭包 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-fip` 紧性的有限交判据 + `prop.product-continuity` 积拓扑的坐标判据 → `thm.stone-profinite` Stone ⟺ 投射有限

**Stone 空间是投射有限空间。** 设 $S$ 是 Stone 空间。考虑 $S$ 的所有有限闭开划分 $E$，规定各块非空，把 $E$ 看成以块为点的有限离散空间。两个划分的块两两取交，去掉空集，就得到公共加细，所以全部划分按加细有向。细划分的块映到包含它的粗划分的块，给出转移映射。把 $x$ 送到各划分中含 $x$ 的块，每个坐标的单点原像就是相应闭开块，故

> 续见 proofs/imp.stone-profinite.3.md
