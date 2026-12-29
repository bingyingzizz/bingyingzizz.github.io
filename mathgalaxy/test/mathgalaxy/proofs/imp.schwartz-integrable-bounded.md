# 二次权重控制尾部，紧区间上用连续性
`imp.schwartz-integrable-bounded` · 推出 · strong 边 · 根 `../`

`def.schwartz-space` Schwartz 空间 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `thm.mct` 单调收敛定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 → `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积

由 `def.schwartz-space`，$p_{n,k}(f)<\infty$ 对一切 $n,k$ 成立。以下简写 $p_{n,k}=p_{n,k}(f)$，所以 $x^kf^{(n)}$ 有界。$x^kf^{(n)}$ 连续，故 Borel 可测（`cor.continuous-measurable`）。当 $|x|\le1$ 时 $|x|^k|f^{(n)}(x)|\le p_{n,k}$；当 $|x|\ge1$ 时 $|x|^k|f^{(n)}(x)|=x^{-2}\,|x|^{k+2}|f^{(n)}(x)|\le p_{n,k+2}\,x^{-2}$。因此

$$\int_{\mathbb R}|x|^k|f^{(n)}|\le p_{n,k}\cdot2+p_{n,k+2}\int_{|x|\ge1}x^{-2}dx .$$

> 续见 proofs/imp.schwartz-integrable-bounded.2.md
