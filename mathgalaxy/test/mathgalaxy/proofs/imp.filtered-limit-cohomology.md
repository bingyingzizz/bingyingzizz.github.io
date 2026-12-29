# 常值预层的 Čech 复形只依赖覆盖的神经
`imp.filtered-limit-cohomology` · 推出 · strong 边 · 根 `../`

`prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `def.cofiltered-category` 余滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.filtered-limit-cohomology` 滤过极限的上同调

记 $P_{Y}$ 为空间 $Y$ 上的预层：非空开集取 $A$、空集取 $0$。它的层化是常值层 $A$，故由 `prop.chaus-cech-eq-h`（预层情形），$H^{n}(Y, A) \cong \check{H}^{n}(Y, P_{Y})$。右边是有限开覆盖的 Čech 上同调的滤过余极限（`prop.cech-as-colim` 与紧性），而每个覆盖的复形只依赖它的神经。

> 续见 proofs/imp.filtered-limit-cohomology.2.md
