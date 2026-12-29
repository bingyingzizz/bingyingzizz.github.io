# 对次数归纳，逐项消掉 $E_{2}^{p,n-p}$
`imp.acyclic-iff-cech` · 推出 · strong 边 · 根 `../`

`def.acyclic-sheaf` 无环层 + `def.cech-cohomology` Čech 上同调 + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.cech-higher-cohomology-presheaf` 高次上同调预层没有零次 Čech 上同调 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `cor.section-functor-limits` 截面函子保小极限 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.acyclic-iff-cech` 无环 ⟺ Čech 上同调为零

由 `cor.section-functor-limits` 和 `prop.left-exact-iff-R0`，截面函子左正合，故零次上同调预层就是 $M$。由 `cor.cech-cohomology-spectral` 用谱序列 $E^{p,q}_{2} = \check{H}^{p}(U, H^{q}(M)) \implies H^{p+q}(U, M)$。

**$\implies$。** $M$ 无环时预层 $H^{q}(M)$（$q > 0$）为零，只剩 $q = 0$ 一行，由 `prop.spectral-degenerate-row` 得 $\check{H}^{n}(U, M) \cong H^{n}(U, M) = 0$（$n > 0$）。

> 续见 proofs/imp.acyclic-iff-cech.2.md
