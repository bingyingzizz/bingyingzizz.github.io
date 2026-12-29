# 对次数归纳，逐项消掉 $E_{2}^{p,n-p}$
`imp.acyclic-iff-cech` · 推出 · strong 边 · 根 `../`

`def.acyclic-sheaf` 无环层 + `def.cech-cohomology` Čech 上同调 + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.cech-higher-cohomology-presheaf` 高次上同调预层没有零次 Čech 上同调 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `cor.section-functor-limits` 截面函子保小极限 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.acyclic-iff-cech` 无环 ⟺ Čech 上同调为零

**$\Longleftarrow$。** 对 $n \ge 1$ 归纳，同时对所有 $U$ 证明 $H^{n}(U, M) = 0$。设对一切 $0 < q < n$、一切 $U$ 已有 $H^{q}(U, M) = 0$。考察总次数 $n$ 的项 $E^{p, n-p}_{2}$：
- $0 < n - p < n$：预层 $H^{n-p}(M)$ 为零，故该项为零；
- $p = 0$：$E^{0,n}_{2} = \check{H}^{0}(U, H^{n}(M)) = 0$（`prop.cech-higher-cohomology-presheaf`）；
- $p = n$：$E^{n,0}_{2} = \check{H}^{n}(U, M) = 0$（假设）。

> 续见 proofs/imp.acyclic-iff-cech.3.md
