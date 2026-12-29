# 仿射图上的有理开集与赋值环延拓
`imp.scheme-embeds-adic` · 推出 · strong 边 · 根 `../`

`prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `prop.rational-localization` 有理开集上的局部化 + `thm.adic-structure-sheaf` 离散 Huber 对的谱与结构层 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `prop.valuation-ring-basic` 赋值环的局部性与整闭性 + `def.scheme` 概形 + `def.affine-scheme` 仿射概形 + `def.finite-type-scheme-morphism` 有限型态射 + `def.separated-scheme-morphism` 分离概形态射 + `def.universally-closed-scheme-morphism` 普遍闭概形态射 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.scheme-embeds-adic` 概形的两种 adic 化的比较

**纤维。** 相对模型的点可唯一写作 $(x,V)$，其中 $x\in X$，$V$ 是 $K=\kappa(x)$ 中包含 $R$ 的像的赋值环。事实上在仿射图上取赋值的支撑和剩余域中的赋值环即可，由 `prop.valuation-ring-basic`，赋值环在其分式域中整闭，故 $\widetilde R_A$ 的像也在 $V$ 中。

> 续见 proofs/imp.scheme-embeds-adic.9.md
