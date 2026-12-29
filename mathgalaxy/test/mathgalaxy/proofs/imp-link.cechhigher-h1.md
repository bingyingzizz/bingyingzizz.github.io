# 五项正合列中 $E^{0,1}_{2}=0$
`imp-link.cechhigher-h1` · 推出 · strong 边 · 根 `../`

`cor.section-functor-limits` 截面函子保小极限 + `prop.left-exact-iff-R0` 左正合性与 R⁰ + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.cech-higher-cohomology-presheaf` 高次上同调预层没有零次 Čech 上同调 + `prop.five-term-spectral-sequence` 谱序列的五项正合列 → `prop.cech-h1-equals-h1` Čech 比较的一次与二次

考虑谱序列 $E^{p,q}_{2} = \check{H}^{p}(X, H^{q}(M)) \implies H^{p+q}(X, M)$（`cor.cech-cohomology-spectral`）。由 `prop.cech-higher-cohomology-presheaf`，$E^{0,q}_{2} = 0$（$q > 0$），特别地 $E^{0,1}_{2} = 0$。由`prop.five-term-spectral-sequence`，第一象限谱序列的五项正合列
$$0 \to E^{1,0}_{2} \to H^{1}(X, M) \to E^{0,1}_{2} \to E^{2,0}_{2} \to H^{2}(X, M)$$
给出 $E^{1,0}_{2} \cong H^{1}(X, M)$，而 $E^{1,0}_{2} = \check{H}^{1}(X, H^{0}(M)) = \check{H}^{1}(X, M)$。由 

> 续见 proofs/imp-link.cechhigher-h1.2.md
