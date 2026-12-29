# 把同阶有限域识别为同一多项式的分裂域
`imp.finite-field-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.prime-subfield` 域的特征与素域分类 + `prop.cyclic-model` 循环子群与元素的阶 + `thm.lagrange` Lagrange 定理 + `prop.root-bound` 根的个数不超过次数 + `thm.splitting-field-unique` 分裂域的唯一性 → `thm.finite-field-unique` 有限域的唯一性

设 $E$ 有 $q=p^n$ 个元素。由有限域的元素个数公式，$E$ 的特征是某个素数，且 $q$ 是这个素数的正整数次幂。由算术基本定理，这个素数只能是 $p$。由素域分类，将 $E$ 的素域与 $\mathbb F_p$ 等同。

> 续见 proofs/imp.finite-field-unique.2.md
