# 球套法换成紧邻域链
`imp.fa-locallycompact-baire` · 推出 · strong 边 · 根 `../`

`prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-fip` 紧性的有限交判据 + `def.dependent-choice` 依赖选择原理 + `def.interior` 内部 → `thm.locally-compact-baire` 局部紧 Hausdorff 是 Baire

将依赖选择原理用于这样的有限初段，就得到一列非空且递减的紧邻域。由 Hausdorff 空间中的紧集必闭，它们在 $X$ 中闭，因而在紧空间 $K_1$ 中也闭。任意有限个的交包含下标最大的那个集合。由紧集的有限交性质，存在 $x\in\bigcap_{n\ge1}K_n$。于是 $x\in U\cap\bigcap_{n\ge1}O_n$，这就证明了稠密性。

> 局部紧 Hausdorff 情形用嵌套的紧邻域代替完备度量情形中半径趋于零的嵌套闭球，利用紧集的有限交性质得到公共点。
