# 有限域的子域判据
`imp.mg4h1-finite-field-subfield` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `thm.finite-field-unique` 有限域的唯一性 + `thm.finite-field-existence` 有限域的存在性 + `thm.poly-ufd` K[x] 是唯一分解整环 → `thm.finite-field-subfield` 有限域的子域判据

若存在嵌入，将小域与其像等同。记大域在小域上的次数为 $d$，由有限域的元素个数公式有 $p^n=(p^m)^d$，故 $n=md$。

反过来，设 $m\mid n$。由有限幂的因式分解（有限等比和），$p^m-1\mid p^n-1$。令 $k=(p^n-1)/(p^m-1)$，则
$$X^{p^n}-X=(X^{p^m}-X)\sum_{i=0}^{k-1} X^{i(p^m-1)}.$$
由有限域的分裂域刻画，大域的所有元素恰好是左边的根。由多项式唯一分解，右边第一个因子在大域中完全分裂。

> 续见 proofs/imp.mg4h1-finite-field-subfield.2.md
