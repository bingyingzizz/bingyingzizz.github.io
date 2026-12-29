# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

设 $T$ 是 $\Omega$ 内的闭三角形，$\eta=\oint_{\partial T} f\,\mathrm{d}z$。把 $T$ 的三条边中点连起来，分成四个全等的小三角形 $T_1,\ldots,T_4$；沿内部边界的积分两两抵消，故

$$\eta=\sum_{j=1}^{4}\eta_j,\qquad \eta_j=\oint_{\partial T_j}f\,\mathrm{d}z.$$

> 续见 proofs/imp.goursat-triangle-proof.2.md
