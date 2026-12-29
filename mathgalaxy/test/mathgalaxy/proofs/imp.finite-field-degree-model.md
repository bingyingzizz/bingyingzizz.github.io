# 先指定基域的嵌入，再延拓基域恒等映射
`imp.finite-field-degree-model` · 推出 · strong 边 · 根 `../`

`thm.finite-field-existence` 有限域的存在性 + `thm.finite-field-subfield` 有限域的子域判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.finite-field-unique` 有限域的唯一性 + `thm.splitting-field-unique` 分裂域的唯一性 → `prop.finite-field-degree-model` 有限域扩张的次数与分裂域

由有限域的元素个数公式，$q=p^r$，其中 $p$ 是 $F$ 的特征，$r\ge1$。由有限域存在定理可取一个 $p^{rn}$ 元域，由子域判据可将 $F$ 嵌入其中。固定这次嵌入，将 $F$ 与它的像等同。

> 续见 proofs/imp.finite-field-degree-model.2.md
