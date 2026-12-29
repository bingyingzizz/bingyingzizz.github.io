# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

**空间侧的同构。** 设 $S$ 是 Stone 空间。映射 $s\mapsto(C\mapsto 1_C(s))$ 从 $S$ 到 $\operatorname{Spec}\operatorname{Clopen}(S)$，$D(C)$ 的逆像为 $C$，故连续。对不同点 $s,t$，把开覆盖 $\{S\setminus\{s\},S\setminus\{t\}\}$ 按 `prop.stone-clopen-refinement` 作开闭加细，含 $s$ 的那块不含 $t$，故映射单射。给定保单位特征 $\chi$，取值为一的开闭集对有限交封闭且都非空，由 `prop.compact-fip` 有公共点 $s$

> 续见 proofs/imp.boolean-stone.7.md
