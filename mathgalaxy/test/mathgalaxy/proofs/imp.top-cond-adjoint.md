# 在各点上取值得到伴随，再识别底空间的终拓扑
`imp.top-cond-adjoint` · 推出 · strong 边 · 根 `../`

`def.underlying-topological-space` 底拓扑空间 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.kappa-compactly-generated` 界内紧生成空间 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `thm.top-cond-adjoint` Top 与 Cond 的伴随

由 `prop.condensation-sheaf`，$X\mapsto\underline X$ 是取值于凝聚态集的函子。底空间按 `def.underlying-topological-space` 带有各映射 $\widehat z:S\to Z(*)$，$s\mapsto s^*z$ 的终拓扑，其中 $S$ 在界内，$z\in Z(S)$，点 $s$ 视为态射 $*\to S$。

> 续见 proofs/imp.top-cond-adjoint.2.md
