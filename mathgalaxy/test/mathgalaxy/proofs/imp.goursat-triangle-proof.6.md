# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

代回得 $|\eta|\le 4^{n}\cdot\varepsilon\,4^{-n}\operatorname{diam}T\operatorname{perim}T=\varepsilon\operatorname{diam}T\operatorname{perim}T$。

$\varepsilon$ 任意，故 $\eta=0$。

∎

> 中点四分法只用「$f$ 复可微」，不需要 $f'$ 连续 —— 这正是 Goursat 对 Cauchy 的改进。
