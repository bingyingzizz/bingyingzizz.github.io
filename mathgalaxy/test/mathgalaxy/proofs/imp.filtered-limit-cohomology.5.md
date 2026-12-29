# 常值预层的 Čech 复形只依赖覆盖的神经
`imp.filtered-limit-cohomology` · 推出 · strong 边 · 根 `../`

`prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `def.cofiltered-category` 余滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.filtered-limit-cohomology` 滤过极限的上同调

，故原两类在更高层相等。这证明了比较映射的单射性。因此
$$\check{H}^{n}(X, P_{X}) = \varinjlim_{(i,\mathfrak{V})} H^{n}\bigl(\check{C}^{\bullet}(\mathfrak{V}, P_{X_{i}})\bigr) = \varinjlim_{i} \check{H}^{n}(X_{i}, P_{X_{i}}),$$
即 $H^{n}(X, A) \cong \varinjlim_{i} H^{n}(X_{i}, A)$。$\blacksquare$
