# 先指定基域的嵌入，再延拓基域恒等映射
`imp.finite-field-degree-model` · 推出 · strong 边 · 根 `../`

`thm.finite-field-existence` 有限域的存在性 + `thm.finite-field-subfield` 有限域的子域判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.finite-field-unique` 有限域的唯一性 + `thm.splitting-field-unique` 分裂域的唯一性 → `prop.finite-field-degree-model` 有限域扩张的次数与分裂域

若 $[E:F]=n$，取基后每个元素由 $n$ 个独立选取的坐标指定，故有 $q^n$ 个元素。反之，若 $|E|=q^n$，由有限域的元素个数公式，$q^{[E:F]}=q^n$，故次数为 $n$。

> 续见 proofs/imp.finite-field-degree-model.3.md
