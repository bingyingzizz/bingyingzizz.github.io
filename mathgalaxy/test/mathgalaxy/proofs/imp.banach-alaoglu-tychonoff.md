# Tychonoff：把 $B_{X^{*}}$ 嵌进紧的积空间
`imp.banach-alaoglu-tychonoff` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `def.weak-star-topology` 弱*拓扑 + `def.dual-banach` 连续对偶空间 + `def.product-topology` 积拓扑 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.banach-alaoglu` Banach–Alaoglu 定理

记标量域为 $\mathbb K$。对 $x\in X$，$D_x=\{z\in\mathbb K:|z|\le\|x\|\}$ 是闭区间或闭圆盘，视为实直线或实平面中的有界闭集，由 Heine–Borel 定理知其紧。由 Tychonoff 定理，$P=\prod_{x\in X}D_x$ 紧。

对偶单位球上的坐标映射 $\Phi(\varphi)=(\varphi(x))_{x\in X}$ 由算子范数估计 $|\varphi(x)|\le\|\varphi\|\|x\|$ 取值于 $P$ 且为单射。弱*拓扑与积拓扑在像上的限制都由有限多个坐标的开条件生成，故 $\Phi$ 是到像上的同胚。

> 续见 proofs/imp.banach-alaoglu-tychonoff.2.md
