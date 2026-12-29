# 用可积性与有界性控制乘积，再换元证明交换律
`imp.convolution-well-defined` · 推出 · strong 边 · 根 `../`

`lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `prop.integration-substitution` 换元积分 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.dct` 控制收敛定理 + `def.integral-complex` 复函数的积分 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-well-defined` 卷积良定

$-\int_{x-N}^{x+N}f(x-s)g(s)ds=\int_N^{-N}F(t)dt=-\int_{-N}^NF(t)dt$，即 $\int_{-N}^Nf(t)g(x-t)dt=\int_{x-N}^{x+N}f(x-s)g(s)ds$。令 $N\to\infty$：左边的被积函数 $F\mathbf 1_{[-N,N]}$ 被 $\|g\|_\infty|f|\in L^1$ 控制，由 `thm.dct` 左边的积分收敛到 $(f*g)(x)$；右边的被积函数 $s\mapsto f(x-s)g(s)\mathbf 1_{[x-N,x+N]}$ 被 $\|f\|_\infty|g|\in L^1$ 控制，同理右边的积分收敛到 

> 续见 proofs/imp.convolution-well-defined.4.md
