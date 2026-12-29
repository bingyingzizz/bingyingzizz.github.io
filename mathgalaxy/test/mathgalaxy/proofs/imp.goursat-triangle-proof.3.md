# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

由 `cor.heine-borel`，原三角形紧。嵌套的非空闭子集有有限交性质，故由 `prop.compact-fip`，交集非空。它们的直径按 $2^{-n}$ 收缩，故交集是唯一一点 $z_0\in T$。$f$ 在 $z_0$ 复可微：对任意 $\varepsilon>0$，当 $|z-z_0|$ 足够小时

$$f(z)=f(z_0)+f'(z_0)(z-z_0)+\rho(z),\qquad |\rho(z)|\le\varepsilon\,|z-z_0|.$$

> 续见 proofs/imp.goursat-triangle-proof.4.md
