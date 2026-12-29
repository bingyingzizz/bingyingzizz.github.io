# 有限域扩张的 Galois 群
`imp.mg4h1-finite-field-galois` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.finite-field-subfield` 有限域的子域判据 + `prop.finite-set-laws` 有限集的基本性质 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `prop.cyclic-model` 循环子群与元素的阶 → `thm.finite-field-galois` 有限域扩张的 Galois 群

由 `thm.artin-fixed-field-degree`，$\operatorname{Gal}(E/F)=H$ 且 $|H|=[E:F]=n$。由有限 Galois 扩张的等价条件，$E/F$ 是 Galois 扩张。由循环群的分类，$H\cong\mathbb Z/n\mathbb Z$。

> 对素数幂 $q$ 及 $n\ge1$，扩张 $\mathbb F_{q^n}/\mathbb F_q$ 是有限 Galois 扩张，其 Galois 群由 $x\mapsto x^q$ 生成，为 $n$ 阶循环群。
