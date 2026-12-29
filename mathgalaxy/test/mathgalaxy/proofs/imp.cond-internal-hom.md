# 底空间伴随、有限积与紧生成空间的指数律
`imp.cond-internal-hom` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `cor.cond-ktop-finite-products` 底空间保有限积 + `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.k-product` k-化与积 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `prop.cond-internal-hom` 内部 Hom 的函数空间刻画

第一式即底空间伴随。对界内测试空间 $T$，由指数对象（内部 Hom）的泛性质（$\mathrm{Cond}$ 是拓扑斯，故笛卡尔闭，见 `thm.cond-topos`、`prop.topos-cartesian-closed`）和底空间伴随，可得下式。这里 `cor.cond-ktop-finite-products` 给出底空间的紧生成积，而由 `thm.top-cond-adjoint` 和 `prop.kappa-cg-basic`，$L(X)$ 紧生成，又 $T$ 局部紧 Hausdorff，由 `prop.k-product` 知该积就是普通拓扑积。


> 续见 proofs/imp.cond-internal-hom.2.md
