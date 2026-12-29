# 常值预层的 Čech 复形只依赖覆盖的神经
`imp.filtered-limit-cohomology` · 推出 · strong 边 · 根 `../`

`prop.chaus-cech-eq-h` 紧 Hausdorff 上 Čech 就是上同调 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `def.cofiltered-category` 余滤过范畴 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.filtered-limit-cohomology` 滤过极限的上同调

这样的覆盖在 $X$ 的开覆盖中共尾：极限拓扑以各层开集的原像为基，紧性给出有限多个基开集细化给定覆盖，余滤过性使它们来自同一层 $j$，而 $\pi_j$ 满保证相应的开集覆盖 $X_j$。这给出从各层余极限到极限空间上同调的满性。若两层的类在极限空间上相等，取使其相等的公共开加细，再按上述方法换成来自某层的有限开加细。为该层和原两层取公共锥，投影满保证所有加细包含关系在锥顶已成立。由于拉回不改变神经，同一余链等式也在锥顶成立

> 续见 proofs/imp.filtered-limit-cohomology.5.md
