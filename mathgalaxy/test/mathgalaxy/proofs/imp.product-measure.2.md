# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

*证明。* 固定 $x \in X$。若 $x \in A$：使 $x \in A_j$ 的那些 $j$，$B_j$ 两两不交（矩形不交），且它们的并是 $B$（$y \in B \iff (x,y) \in A \times B$）；由 $\nu$ 的可数可加性 $\nu(B) = \sum_{j : x \in A_j} \nu(B_j)$。若 $x \notin A$：使 $x \in A_j$ 的 $j$ 必有 $B_j = \emptyset$（否则 $(x, y) \in A_j \times B_j \subseteq A \times B$），贡献为零。所以对每个 $x$，在 $[0,\infty]$ 中有

$$\chi_A(x)\,\nu(B)=\sum_j\chi_{A_j}(x)\,\nu(B_j).$$

> 续见 proofs/imp.product-measure.3.md
