# 由子群对应插入中间项
`imp.finite-group-subnormal-refinement` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `def.composition-series` 合成列 + `def.simple-group` 单群 + `def.subnormal-series` 次正规列 → `thm.finite-group-subnormal-refinement` 次正规列可加细为合成列

设链中相邻两项 $A\trianglelefteq C$ 的商 $C/A$ 不是单群。因 $A\ne C$，$C/A$ 有非平凡真正规子群 $\bar H$。由子群对应定理，它对应 $A<H<C$ 且 $H\trianglelefteq C$；又 $A\trianglelefteq C$ 蕴含 $A\trianglelefteq H$。插入 $H$ 仍得各项互异的次正规列。

各项互异时链的长度不超过 $|G|-1$，故插入过程有限步终止。终止时每个相邻商都是单群，即得合成列。

对非平凡群，从 $\{e\}\trianglelefteq G$ 开始加细即可。平凡群取长度为零的列。
