# 链式法则 + Newton–Leibniz $\implies$ 换元公式
`imp.substitution` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.derivative-rules` 求导法则 + `prop.integrable-examples` 哪些函数可积 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.integration-substitution` 换元积分

设 $\varphi$ 有连续导数，$f$ 连续，并令 $G$ 是 $f$ 的一个原函数（由第一基本定理，$G(x) := \int_{a}^{x} f$ 就是）。把被积函数在区间两端外按端点值常值延拓，相应原函数也用积分延拓，这样即使内层函数取到端点也能应用链式法则。则 $G(\varphi(t))$ 对 $t$ 可导，且由链式法则

$$\frac{d}{dt} G\bigl(\varphi(t)\bigr) = G'\bigl(\varphi(t)\bigr)\,\varphi'(t) = f\bigl(\varphi(t)\bigr)\,\varphi'(t)$$

> 续见 proofs/imp.substitution.2.md
