# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

若一族 $D(b)$ 覆盖全谱，则这些 $b$ 生成单位理想，否则取包含它们的极大理想 $M$，商映射在这些 $b$ 上全取零，是未被覆盖的点。把单位元写成有限线性组合 $1=\sum_ic_ib_i$，任一特征必在某个 $b_i$ 上取一，便得到有限子覆盖。故谱紧。

> 续见 proofs/imp.boolean-stone.5.md
