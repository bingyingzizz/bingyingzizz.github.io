# 底空间伴随、有限积与紧生成空间的指数律
`imp.cond-internal-hom` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `cor.cond-ktop-finite-products` 底空间保有限积 + `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.k-product` k-化与积 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `prop.cond-internal-hom` 内部 Hom 的函数空间刻画

$$\underline{\operatorname{Hom}}(X,\underline Y)(T)\cong\operatorname{Hom}_{\mathrm{Cond}}(X\times\underline T,\underline Y)\cong C(X(*)_{\mathrm{top}}\times T,Y).$$
若 $Y$ 紧生成，紧生成空间的指数律（`prop.cg-cartesian-closed`）给出该集合自然同构于 $C(T,kC(X(*)_{\mathrm{top}},Y))$，故内部 Hom 是所述空间的凝聚态化。若 $X=\underline{X_0}$，且 $k_\kappa X_0=X_0$，底空间伴随就给出 $X(*)_{\mathrm{top}}=X_0$，得到特例。
