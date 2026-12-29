# 有限域扩张的 Galois 群
`imp.mg4h1-finite-field-galois` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.finite-field-subfield` 有限域的子域判据 + `prop.finite-set-laws` 有限集的基本性质 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `prop.cyclic-model` 循环子群与元素的阶 → `thm.finite-field-galois` 有限域扩张的 Galois 群

由有限域的分裂域刻画，$E$ 的每个元素满足 $x^{q^n}=x$，故 $\sigma^n$ 为恒等映射。同理 $F$ 中每个元素都被 $\sigma$ 固定。由根数上界，$X^q-X$ 至多有 $q$ 个根，故没有其他不动点。有限群 $H=\langle\sigma\rangle$ 的不动域恰为 $F$

> 续见 proofs/imp.mg4h1-finite-field-galois.4.md
