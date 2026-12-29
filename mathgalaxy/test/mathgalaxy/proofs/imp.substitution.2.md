# 链式法则 + Newton–Leibniz $\implies$ 换元公式
`imp.substitution` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.derivative-rules` 求导法则 + `prop.integrable-examples` 哪些函数可积 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.integration-substitution` 换元积分

右边的函数连续，在紧区间上由最值定理有界，因而可积。对它在 $[\alpha, \beta]$ 上用 Newton–Leibniz：

$$\int_{\alpha}^{\beta} f\bigl(\varphi(t)\bigr)\varphi'(t)\,\mathrm{d}t = G\bigl(\varphi(\beta)\bigr) - G\bigl(\varphi(\alpha)\bigr) = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm{d}x$$

最后一步再用一次 Newton–Leibniz（$G$ 是 $f$ 的原函数）。∎

> 两个方向的换元（「凑微分」与「变量替换」）在这一个公式里，因为等式两边可以任意读：从左读是代入，从右读是替换。
