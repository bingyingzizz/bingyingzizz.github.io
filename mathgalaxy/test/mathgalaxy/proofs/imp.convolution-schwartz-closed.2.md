# 对 x 求导落在因子 f 上；加权估计用 |x|^k 的二项不等式
`imp.convolution-schwartz-closed` · 推出 · strong 边 · 根 `../`

`prop.convolution-well-defined` 卷积良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 → `prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数

**求导。** 固定正整数 $N$，令 $x\in[-N,N]$。$\partial_x\bigl(f(x-s)g(s)\bigr)=f'(x-s)g(s)$ 处处存在，$|f'(x-s)g(s)|\le\|f'\|_\infty|g(s)|$，控制函数 $\|f'\|_\infty|g|\in L^1$ 与 $x$ 无关（`lem.schwartz-integrable-bounded`）。`thm.differentiate-under-integral`(b) 给 $f*g$ 在 $(-N,N)$ 可微，$N$ 任意，所以 $(f*g)'=f'*g$。由 `prop.schwartz-closed-derivative-x`，$f^{(n)}\in\mathcal S$，归纳得 $(f*g)^{(n)}=f^{(n)}*g$，所以 $f*g\in C^\infty$；再由交换性 

> 续见 proofs/imp.convolution-schwartz-closed.3.md
