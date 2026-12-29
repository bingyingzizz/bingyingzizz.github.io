# 对次数归纳，逐项消掉 $E_{2}^{p,n-p}$
`imp.acyclic-iff-cech` · 推出 · strong 边 · 根 `../`

`def.acyclic-sheaf` 无环层 + `def.cech-cohomology` Čech 上同调 + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.cech-higher-cohomology-presheaf` 高次上同调预层没有零次 Čech 上同调 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `cor.section-functor-limits` 截面函子保小极限 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.acyclic-iff-cech` 无环 ⟺ Čech 上同调为零

所以总次数 $n$ 的 $E_{2}$ 项全为零。后续页对应项都是其子商，极限页上也为零。极限给出 $H^n(U,M)$ 的有限过滤的所有分次块，故 $H^{n}(U, M) = 0$。负次由两种复形均集中于非负次得出。$\blacksquare$
