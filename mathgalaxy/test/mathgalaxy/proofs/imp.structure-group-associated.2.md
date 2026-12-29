# 按转移函数粘合局部积并构造配丛
`imp.structure-group-associated` · 推出 · strong 边 · 根 `../`

`def.structure-group` 结构群 + `def.transition-function` 转移函数 + `def.principal-bundle` 主丛 + `prop.principal-bundle-transitions` 主丛的转移函数 + `prop.associated-bundle-sections` 配丛的局部平凡化与截面 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `prop.bundle-metric` 纤维度量的存在性 + `thm.gram-schmidt` Gram–Schmidt 正交化 → `prop.structure-group-associated` 由转移函数粘合主丛

以 $G$ 左乘自身作相同粘合，右乘与换图交换，给出主丛 $P$。其局部单位截面满足 $s_j=s_i g_{ij}$，故配丛的坐标按 $z_i=g_{ij}z_j$ 变换，正是原来的作用，逐片恒等映射粘成同构。反过来，由 `prop.principal-bundle-transitions`，主丛的等变平凡化给出满足上闭链条件的光滑 $g_{ij}$，而 `prop.associated-bundle-sections` 的局部坐标表明它们经左作用正是配丛的转移函数。

> 续见 proofs/imp.structure-group-associated.3.md
