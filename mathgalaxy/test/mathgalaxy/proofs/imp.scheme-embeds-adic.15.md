# 仿射图上的有理开集与赋值环延拓
`imp.scheme-embeds-adic` · 推出 · strong 边 · 根 `../`

`prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环 + `prop.rational-localization` 有理开集上的局部化 + `thm.adic-structure-sheaf` 离散 Huber 对的谱与结构层 + `prop.integral-closure-basic` 整闭包与整性的传递性 + `prop.valuation-ring-basic` 赋值环的局部性与整闭性 + `def.scheme` 概形 + `def.affine-scheme` 仿射概形 + `def.finite-type-scheme-morphism` 有限型态射 + `def.separated-scheme-morphism` 分离概形态射 + `def.universally-closed-scheme-morphism` 普遍闭概形态射 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.scheme-embeds-adic` 概形的两种 adic 化的比较

$V$ 的闭点上方。此时 $V\subseteq\mathcal O_{Z,z}\subseteq K$，第一箭头是局部同态。若 $t\in\mathcal O_{Z,z}$ 不属于 $V$，则 $t^{-1}$ 属于 $V$ 的极大理想，却在 $\mathcal O_{Z,z}$ 中可逆，矛盾。故 $\mathcal O_{Z,z}=V$，由 $\operatorname{Spec}\mathcal O_{Z,z}\to Z\to X$ 得到延拓

> 续见 proofs/imp.scheme-embeds-adic.16.md
