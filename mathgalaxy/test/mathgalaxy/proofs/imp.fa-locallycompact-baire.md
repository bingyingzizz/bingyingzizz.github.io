# 球套法换成紧邻域链
`imp.fa-locallycompact-baire` · 推出 · strong 边 · 根 `../`

`prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-fip` 紧性的有限交判据 + `def.dependent-choice` 依赖选择原理 + `def.interior` 内部 → `thm.locally-compact-baire` 局部紧 Hausdorff 是 Baire

设 $O_n$ 是局部紧 Hausdorff 空间 $X$ 中的稠密开集，任取非空开集 $U$。令 $U_0=U$。若 $U_{n-1}$ 已经选定且非空开，则可在 $U_{n-1}\cap O_n$ 中取一点 $x_n$。由紧邻域基的存在性，在这个交集中有 $x_n$ 的紧邻域 $K_n$。令 $U_n=\operatorname{int}K_n$，则
$$x_n\in U_n\subseteq K_n\subseteq U_{n-1}\cap O_n.$$

> 续见 proofs/imp.fa-locallycompact-baire.2.md
