# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

线性函数 $f(z_0)+f'(z_0)(z-z_0)$ 的原函数为 $f(z_0)(z-z_0)+f^\prime(z_0)(z-z_0)^2/2$。沿每条边参数化，再对实部和虚部分别用 `thm.ftc-riemann-part2`，端点值沿闭路相消，因此

$$\eta_n=\oint_{\partial T^{(n)}}\rho(z)\,\mathrm{d}z.$$

> 续见 proofs/imp.goursat-triangle-proof.5.md
