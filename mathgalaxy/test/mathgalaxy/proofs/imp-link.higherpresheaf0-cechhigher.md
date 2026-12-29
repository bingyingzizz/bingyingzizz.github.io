# 零层化的分离化为零
`imp-link.higherpresheaf0-cechhigher` · 推出 · strong 边 · 根 `../`

`prop.higher-cohomology-presheaf-zero` 高次上同调预层的关联层为零 + `prop.cech-properties` Čech 函子的性质 + `thm.sheafification` 层化 + `prop.left-exact-iff-R0` 左正合性与 R⁰ → `prop.cech-higher-cohomology-presheaf` 高次上同调预层没有零次 Čech 上同调

记 $P = H^{n}(M)$。由 `prop.higher-cohomology-presheaf-zero`，$P^{\sharp} = 0$。$P^{\sharp} = \widehat{H}\widehat{H}P$（`thm.sheafification`），而 $\widehat{H}P$ 分离，所以自然映射 $\widehat{H}P \to \widehat{H}\widehat{H}P$ 单（`prop.cech-properties`）。故 $\widehat{H}P = 0$，由于 Čech 函子左正合，由`prop.left-exact-iff-R0`，对每个 $X$ 有 $\check{H}^{0}(X, P) = (\widehat{H}P)(X) = 0$。$\blacksquare$
