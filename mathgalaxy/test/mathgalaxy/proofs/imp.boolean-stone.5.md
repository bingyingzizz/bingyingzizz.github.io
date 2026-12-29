# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

**环侧的同构。** $b\mapsto D(b)$ 保持环运算，把 $1$ 送到全谱。若 $b\ne0$，则 $1+b$ 生成真理想，因为由 $1=c(1+b)$ 乘以 $b$ 得 $b=0$。取包含它的极大理想，所得特征在 $b$ 上取一，所以映射单射。由 `prop.compact-basic-operations`，谱的每个开闭集紧，故是有限个基开集的并，而 $D(a)\cup D(b)=D(a+b+ab)$，空并为 $D(0)$，故映射满射。

> 续见 proofs/imp.boolean-stone.6.md
