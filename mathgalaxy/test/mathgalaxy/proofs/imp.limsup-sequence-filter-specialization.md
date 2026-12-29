# 自然数尾滤子与基约简
`imp.limsup-sequence-filter-specialization` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.limsup-liminf` 数列的上、下极限 + `prop.limsup-filter-basis` 上下极限可沿滤子基计算 + `def.filter` 滤子 → `prop.limsup-sequence-filter-specialization` 数列上下极限是尾滤子特例

对 $n\in\mathbb N$ 令 $T_n=\{k\in\mathbb N:k\ge n\}$。这些尾集都非空，且 $T_{\max(m,n)}=T_m\cap T_n$。由 `def.filter`，包含某个尾集的所有子集构成滤子，以这些尾集为滤子基。

把 $k\mapsto x_k$ 作为函数，由 `def.limsup-filter` 及 `prop.limsup-filter-basis`，沿该滤子取上、下极限时，外层只须遍历这些尾集。代入便得到 $\inf_n\sup_{k\ge n}x_k$ 与 $\sup_n\inf_{k\ge n}x_k$，恰是 `def.limsup-liminf` 的两个定义。
