# 对 x 求导落在因子 f 上；加权估计用 |x|^k 的二项不等式
`imp.convolution-schwartz-closed` · 推出 · strong 边 · 根 `../`

`prop.convolution-well-defined` 卷积良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.integral-abs-ineq` 积分绝对值不等式 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 → `prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数

**衰减。** 对 $k\ge0$：$|x|^k\le(|x-s|+|s|)^k\le2^k(|x-s|^k+|s|^k)$。于是由积分的绝对值不等式
$$|x|^k|(f^{(n)}*g)(x)|\le2^k\Bigl(\int|x-s|^k|f^{(n)}(x-s)||g(s)|ds+\int|f^{(n)}(x-s)||s|^k|g(s)|ds\Bigr)\le2^k\Bigl(p_{n,k}(f)\|g\|_1+\|f^{(n)}\|_\infty\!\int|s|^k|g(s)|ds\Bigr),$$
右边有限且与 $x$ 无关（`lem.schwartz-integrable-bounded`）。所以 $\sup_x|x|^k|(f*g)^{(n)}(x)|<\infty$，$f*g\in\mathcal S$。∎
