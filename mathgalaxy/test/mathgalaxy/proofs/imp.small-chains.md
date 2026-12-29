# 重心重分保持小链并给出同调同构
`imp.small-chains` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.chain-homotopy` 链同伦 + `def.standard-simplex` 标准单纯形 + `def.barycentric-subdivision` 重心重分 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 → `lem.small-chains` 小链定理

**重分与链同伦。** 在`def.standard-simplex`上构造`def.barycentric-subdivision`算子和它与恒等之间的`def.chain-homotopy`。对标准单形的有序仿射面 $\tau$，记 $b_\tau$ 为重心，$b*c$ 表示把 $b$ 插在仿射链各项顶点序列的首位。由交错边界公式，$\partial(b*c)=c-b*(\partial c)$，零次用增广边界并约定空面锥到顶点。顶点上令 $\mathrm{Sd}=\mathrm{id}$、$T=0$。对正维面递归置
$$\mathrm{Sd}\,\tau=b_\tau*(\mathrm{Sd}\,\partial\tau),\qquad T\tau=b_\tau*(\mathrm{Sd}\,\tau-\tau-T\partial\tau).$$
第一式的锥底由归纳和 $\partial^2=0$ 得边界为零，故 

> 续见 proofs/imp.small-chains.2.md
