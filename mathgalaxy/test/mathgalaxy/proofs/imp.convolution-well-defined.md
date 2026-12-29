# 用可积性与有界性控制乘积，再换元证明交换律
`imp.convolution-well-defined` · 推出 · strong 边 · 根 `../`

`lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `prop.integration-substitution` 换元积分 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.dct` 控制收敛定理 + `def.integral-complex` 复函数的积分 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-well-defined` 卷积良定

**(1)** $t\mapsto f(t)g(x-t)$ 连续，故可测（`cor.continuous-measurable`），且 $|f(t)g(x-t)|\le\|g\|_\infty|f(t)|$，其中 $\|g\|_\infty<\infty$、$f\in L^1$ 由 `lem.schwartz-integrable-bounded`。故可积。由积分的绝对值不等式：$|(f*g)(x)|\le\int|f(t)g(x-t)|\,\mathrm{d}t\le\|g\|_\infty\int|f|=\|g\|_\infty\|f\|_1$。

> 续见 proofs/imp.convolution-well-defined.2.md
