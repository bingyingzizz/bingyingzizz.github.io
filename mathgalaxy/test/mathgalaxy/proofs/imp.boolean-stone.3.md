# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

再证谱紧。先看商环。由 `thm.maximal-ideal-existence`，每个真理想包含于某个极大理想中。设 $M$ 为这样的极大理想。若 $b\notin M$，则 $M+(b)=B$，故存在 $c\in B$ 使 $1-cb\in M$。于是商环 $B/M$ 的每个非零元都可逆，由幂等性它必为一，故商环同构于 $\mathbb F_2$，商映射是核为 $M$ 的特征。

> 续见 proofs/imp.boolean-stone.4.md
