# 常值预层的 Čech 复形只依赖覆盖的神经
`imp.filtered-limit-cohomology` · 推出 · strong 边 · 根 `../`

`prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `def.cofiltered-category` 余滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.filtered-limit-cohomology` 滤过极限的上同调

由 `thm.tykhonov`，各层的乘积紧。相容条件是 Hausdorff 空间中对角线的原像，故极限作为闭子空间仍紧 Hausdorff。过渡映射满，投影 $\pi_{i} : X \to X_{i}$ 满。事实上固定该层一点，在各层的紧乘积中要求这一坐标取定值并满足所有相容条件。这些条件闭，任取有限多个，先由 `prop.filtered-finite-cocones` 为这有限张图及指定层取相容锥，再利用过渡映射满将指定点提升到锥顶。锥给出涉及坐标的相容赋值，其余坐标任填即可（每层与指定层有公共上层，故均非空

> 续见 proofs/imp.filtered-limit-cohomology.3.md
