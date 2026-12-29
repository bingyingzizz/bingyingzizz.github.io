# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

。若 $\chi(C)=0$，则补集 $S\setminus C$ 取值为一，故 $s\notin C$。所以 $s$ 处的求值恰为 $\chi$，映射满射。由 `prop.compact-hausdorff-closed-map` 知此连续双射是闭映射，再由 `prop.homeomorphism-criteria`，它是同胚。

> 续见 proofs/imp.boolean-stone.8.md
