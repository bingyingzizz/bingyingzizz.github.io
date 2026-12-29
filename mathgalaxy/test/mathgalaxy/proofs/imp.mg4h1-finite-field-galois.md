# 有限域扩张的 Galois 群
`imp.mg4h1-finite-field-galois` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.finite-field-subfield` 有限域的子域判据 + `prop.finite-set-laws` 有限集的基本性质 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `prop.cyclic-model` 循环子群与元素的阶 → `thm.finite-field-galois` 有限域扩张的 Galois 群

写 $q=p^r$。由 `thm.finite-field-subfield`，因 $r\mid rn$，所需子域存在且唯一。记 $F=\mathbb F_q\subseteq E=\mathbb F_{q^n}$。有限域的元素个数公式给出特征为 $p$ 且 $[E:F]=n$。由 Frobenius 同态，$\sigma(x)=x^q$ 是域单射。由有限集的单射满射

> 续见 proofs/imp.mg4h1-finite-field-galois.2.md
