# 沿函子作左右 Kan 延拓，并逐点计算极限
`imp-link.kanex-indtop` · 推出 · strong 边 · 根 `../`

`prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `prop.kan-extension-adjoint` Kan 延拓与伴随的存在性 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射

对 $\mathcal C$ 上的预层 $T$，沿 $g^{\mathrm{op}}$ 取左、右 Kan 延拓。由于两个范畴小，所需逗号范畴均小，而集合范畴有相应的极限与余极限。由 `prop.kan-extension-adjoint` 分别给出 $\hat g_!\dashv\hat g^{-1}$ 和 $\hat g^{-1}\dashv\hat g_*$。预层的极限与余极限逐项计算，故预复合保两者。特别地，$\hat g^{-1}$ 左正合，与右伴随一起定义从 $\widehat{\mathcal C}$ 到 $\widehat{\mathcal C'}$ 的几何态射。
