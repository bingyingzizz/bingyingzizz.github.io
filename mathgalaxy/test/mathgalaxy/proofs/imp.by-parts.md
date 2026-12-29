# 乘积求导 + Newton–Leibniz $\implies$ 分部积分
`imp.by-parts` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.derivative-rules` 求导法则 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.integral-linear` 积分的线性与区间可加 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.integration-by-parts` 分部积分

设 $F, G$ 可导、$F', G'$ 可积。乘积求导法则给出

$$(FG)' = F'G + FG'$$

由可导性知 $F,G$ 连续，在紧区间上由最值定理有界，因而可积。由 `prop.riemann-product` 知 $F'G$ 与 $FG'$ 分别可积，从而它们的和 $(FG)'$ 可积。由 Newton–Leibniz 公式与积分线性性，

$$F(b)G(b) - F(a)G(a) = \int_a^b (FG)' = \int_a^b F'G + \int_a^b FG'$$

> 续见 proofs/imp.by-parts.2.md
