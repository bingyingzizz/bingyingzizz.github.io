# 有限域的子域判据
`imp.mg4h1-finite-field-subfield` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `thm.finite-field-unique` 有限域的唯一性 + `thm.finite-field-existence` 有限域的存在性 + `thm.poly-ufd` K[x] 是唯一分解整环 → `thm.finite-field-subfield` 有限域的子域判据

这些根在素域上生成的子域就是 $X^{p^m}-X$ 的分裂域。由有限域存在定理，它有 $p^m$ 个元素，由有限域唯一性，它与给定小域同构。大域的任一同样大小的子域也必包含这些根，由元素个数相等，只能是该子域。

> 给定素数 $p$ 与 $m,n\ge1$，存在保单位域嵌入 $\mathbb F_{p^m}\hookrightarrow\mathbb F_{p^n}$ 当且仅当 $m\mid n$；唯一的是这个嵌入的子域像，不是嵌入映射本身。
