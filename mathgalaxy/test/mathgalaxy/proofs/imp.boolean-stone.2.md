# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

**谱是 Stone 空间。** 令 $D(b)=\{\chi:\chi(b)=1\}$。因 $D(1+b)$ 为其补集且 $D(ab)=D(a)\cap D(b)$，这些集合构成谱的开闭基。两个不同的特征必在某个元素上取值不同，因此被相应基开集及其补分离。故谱是 Hausdorff 空间，而且全不连通。

> 续见 proofs/imp.boolean-stone.3.md
