# 逐点单调收敛 $\implies$ 几乎处处单调收敛
`imp.mct-ae` · 推出 · strong 边 · 根 `../`

`thm.mct` 单调收敛定理 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `cor.mct-ae` 单调收敛定理（几乎处处版本）

取一个可测零集 $N$，使 $f_n\uparrow f$ 在其补集上成立。令 $g_n=f_n\mathbf 1_{N^c}$、$g=f\mathbf 1_{N^c}$，在 $N$ 上统一取零。则 $g_n\uparrow g$ 处处成立。由 `prop.nonnegative-integral-order`，修改零集上的值不改变积分。应用 `thm.mct` 得 $\int f=\int g=\lim_n\int g_n=\lim_n\int f_n$。
