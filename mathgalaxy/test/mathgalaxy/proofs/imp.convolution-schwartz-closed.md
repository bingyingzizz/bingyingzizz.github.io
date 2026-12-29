# 对 x 求导落在因子 f 上；加权估计用 |x|^k 的二项不等式
`imp.convolution-schwartz-closed` · 推出 · strong 边 · 根 `../`

`prop.convolution-well-defined` 卷积良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 → `prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数

由 `prop.convolution-well-defined`(2)，$(f*g)(x)=\int f(x-s)g(s)ds=(g*f)(x)$。

> 续见 proofs/imp.convolution-schwartz-closed.2.md
