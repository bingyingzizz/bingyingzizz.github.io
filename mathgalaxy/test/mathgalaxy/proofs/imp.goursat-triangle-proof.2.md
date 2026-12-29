# 全纯 + 围道积分 $\implies$ 三角形上的积分为零
`imp.goursat-triangle-proof` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-fip` 紧性的有限交判据 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.holomorphic` 全纯函数 + `def.contour-integral` 复围道积分 → `lem.goursat-triangle` Goursat 三角形引理

于是有某个 $j$ 使 $|\eta_j|\ge|\eta|/4$。取 $T^{(1)}=T_j$，重复这一分法，得到嵌套的闭三角形 $T\supset T^{(1)}\supset T^{(2)}\supset\cdots$，满足

$$|\eta|\le 4^{n}\,|\eta_n|,\qquad \eta_n=\oint_{\partial T^{(n)}}f\,\mathrm{d}z.$$

> 续见 proofs/imp.goursat-triangle-proof.3.md
