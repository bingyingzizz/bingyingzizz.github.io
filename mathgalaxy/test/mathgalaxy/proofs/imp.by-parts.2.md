# 乘积求导 + Newton–Leibniz $\implies$ 分部积分
`imp.by-parts` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.derivative-rules` 求导法则 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.integral-linear` 积分的线性与区间可加 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.integration-by-parts` 分部积分

移项即得 $\int_a^b FG' = F(b)G(b) - F(a)G(a) - \int_a^b F'G$。∎

> 先用振幅判据分别检查两项的可积性，才可把导数的积分拆成两项。
