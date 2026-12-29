# 在各点上取值得到伴随，再识别底空间的终拓扑
`imp.top-cond-adjoint` · 推出 · strong 边 · 根 `../`

`def.underlying-topological-space` 底拓扑空间 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.kappa-compactly-generated` 界内紧生成空间 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `thm.top-cond-adjoint` Top 与 Cond 的伴随

**底空间的生成性。** 各 $\widehat z$ 都从界内紧 Hausdorff 空间出发，由 `prop.kappa-cg-basic` 第 3 条，底空间界内紧生成。若 $Z=\underline Y$，对 $z\in C(S,Y)$ 有 $\widehat z=z$，所以底空间带有全体界内测试映射 $S\to Y$ 的终拓扑，按 `def.kappa-compactly-generated`，它就是 $k_\kappa Y$。

> 续见 proofs/imp.top-cond-adjoint.5.md
