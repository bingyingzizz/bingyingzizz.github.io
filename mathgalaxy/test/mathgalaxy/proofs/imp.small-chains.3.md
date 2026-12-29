# 重心重分保持小链并给出同调同构
`imp.small-chains` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.chain-homotopy` 链同伦 + `def.standard-simplex` 标准单纯形 + `def.barycentric-subdivision` 重心重分 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 → `lem.small-chains` 小链定理

**小链包含。** 由递归锥公式，重分的每一项对应一条嵌套面链，故由`lem.subdivision-mesh`，正维 $p$ 的网径每次至多乘 $p/(p+1)$。标准单形在欧氏空间中闭且有界，故由 `cor.heine-borel` 知它紧。对每个奇异单形 $\sigma$，当 $W$ 取遍 $\mathcal U$ 时，各 $\sigma^{-1}(\operatorname{int}W)$ 构成标准单形的开覆盖。由`lem.lebesgue-number`可知足够多次重分后每一项都是小单形。零维本来就小，对有限链取各项所需次数的最大值即可。

> 续见 proofs/imp.small-chains.4.md
