# 把同阶有限域识别为同一多项式的分裂域
`imp.finite-field-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.prime-subfield` 域的特征与素域分类 + `prop.cyclic-model` 循环子群与元素的阶 + `thm.lagrange` Lagrange 定理 + `prop.root-bound` 根的个数不超过次数 + `thm.splitting-field-unique` 分裂域的唯一性 → `thm.finite-field-unique` 有限域的唯一性

首一多项式 $X^q-X$ 的次数为 $q$，在 $E$ 中已有 $q$ 个不同的根。由根数上界中的重数分解，每个根的重数都是一，余因子只能是常数，故多项式完全分裂。全部根就是 $E$ 的全部元素，因此它们生成 $E$。对两个这样的分裂域应用分裂域唯一性，将素域的恒等映射延拓为两域间的同构。

> 若 $q=p^n$，其中 $p$ 为素数、$n\ge1$，任意两个 $q$ 元有限域都是 $X^q-X$ 在素域 $\mathbb F_p$ 上的分裂域，故存在固定素域的域同构；该同构不必唯一。
