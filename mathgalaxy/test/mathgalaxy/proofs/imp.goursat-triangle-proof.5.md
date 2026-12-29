# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

在 $\partial T^{(n)}$ 上 $|z-z_0|\le \operatorname{diam}T^{(n)}=2^{-n}\operatorname{diam}T$，且周长 $\le 2^{-n}\operatorname{perim}T$，因此当下标充分大时，由 `prop.contour-sum-estimate` 的长度估计

$$|\eta_n|\le \varepsilon\cdot 2^{-n}\operatorname{diam}T\cdot 2^{-n}\operatorname{perim}T.$$

> 续见 proofs/imp.goursat-triangle-proof.6.md
