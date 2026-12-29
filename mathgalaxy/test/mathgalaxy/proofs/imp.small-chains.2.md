# 重心重分保持小链并给出同调同构
`imp.small-chains` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.chain-homotopy` 链同伦 + `def.standard-simplex` 标准单纯形 + `def.barycentric-subdivision` 重心重分 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 → `lem.small-chains` 小链定理

$\partial\mathrm{Sd}=\mathrm{Sd}\partial$。第二式的锥底由此式和低维同伦等式也有零边界，故 $\partial T+T\partial=\mathrm{Sd}-\mathrm{id}$。构造与面含入相容。对奇异单形 $\sigma$，把标准单形中的两条链与 $\sigma$ 复合即得相应算子。它们都保持小链。

> 续见 proofs/imp.small-chains.3.md
