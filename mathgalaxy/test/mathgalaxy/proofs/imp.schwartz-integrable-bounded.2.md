# 二次权重控制尾部，紧区间上用连续性
`imp.schwartz-integrable-bounded` · 推出 · strong 边 · 根 `../`

`def.schwartz-space` Schwartz 空间 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `thm.mct` 单调收敛定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 → `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积

计算：在 $[1,N]$ 上 $\int_1^Nx^{-2}dx=1-1/N$（`thm.ftc-riemann-part2`，原函数 $-x^{-1}$），连续函数的 Riemann 积分等于 Lebesgue 积分（`prop.riemann-implies-lebesgue`），令 $N\to\infty$ 用单调收敛定理得 $\int_1^\infty x^{-2}=1$，对称地 $\int_{|x|\ge1}x^{-2}dx=2$。所以积分 $\le2p_{n,k}+2p_{n,k+2}$。∎
