# 把同阶有限域识别为同一多项式的分裂域
`imp.finite-field-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.prime-subfield` 域的特征与素域分类 + `prop.cyclic-model` 循环子群与元素的阶 + `thm.lagrange` Lagrange 定理 + `prop.root-bound` 根的个数不超过次数 + `thm.splitting-field-unique` 分裂域的唯一性 → `thm.finite-field-unique` 有限域的唯一性

对任意 $a\in E^\times$，由循环子群与元素的阶之间的关系，$\langle a\rangle$ 有 $\operatorname{ord}(a)$ 个元素。对这个子群应用 Lagrange 定理，得到 $\operatorname{ord}(a)\mid q-1$，故 $a^{q-1}=1$。于是包括零在内的每个元素都满足 $a^q=a$。

> 续见 proofs/imp.finite-field-unique.3.md
