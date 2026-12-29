# 对固定覆盖消去所有正次行
`imp.cech-acyclic-cover` · 推出 · strong 边 · 根 `../`

`thm.cartan-leray` Cartan–Leray 谱序列 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `def.sheaf-cohomology` 层上同调 + `cor.section-functor-limits` 截面函子保小极限 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `cor.cech-acyclic-cover` 无环覆盖判据

在`thm.cartan-leray`中，每一正次行使用的各个截面群在相应纤维积上均为零，故第二页只可能留下 $q=0$ 行。由 `cor.section-functor-limits`，截面函子保持核与有限积，故由`prop.left-exact-iff-R0`知 $\mathcal H^0(M)(U)=M(U)$。所以 $E_2^{n,0}$ 正是题中的固定覆盖 Čech 复形的上同调。由`prop.spectral-degenerate-row`，它自然同构于第 $n$ 次总上同调。
