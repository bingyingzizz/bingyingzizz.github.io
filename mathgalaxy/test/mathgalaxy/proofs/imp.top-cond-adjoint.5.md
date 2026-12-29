# 在各点上取值得到伴随，再识别底空间的终拓扑
`imp.top-cond-adjoint` · 推出 · strong 边 · 根 `../`

`def.underlying-topological-space` 底拓扑空间 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.kappa-compactly-generated` 界内紧生成空间 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `thm.top-cond-adjoint` Top 与 Cond 的伴随

**忠实与全忠实。** $\underline f$ 在单点空间上就是 $f$ 的底层函数，故函子忠实。若 $k_\kappa Y=Y$，伴随给出 $\operatorname{Hom}_{\mathrm{Cond}}(\underline Y,\underline X)\cong C(Y,X)$，它把 $\underline f$ 送到 $f$，所以凝聚态化在这些空间的满子范畴上全忠实。

> 固定测试界时，凝聚态化再取底空间得到 $k_\kappa X$，不一定等于通常的 $kX$。
