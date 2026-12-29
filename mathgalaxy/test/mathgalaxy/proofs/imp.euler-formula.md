# 级数的奇偶拆分 $\implies$ Euler 公式
`imp.euler-formula` · 推出 · strong 边 · 根 `../`

`def.exp-function` 指数函数 + `def.trig-function` 正弦与余弦 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.trig-series-radius` 正弦与余弦的收敛半径 → `thm.euler-formula` Euler 公式

把 `def.exp-function` 的级数截到 $2N+1$ 次。由于 $i^{2k}=(-1)^k$ 且 $i^{2k+1}=i(-1)^k$，
$$\sum_{n=0}^{2N+1}\frac{(i\theta)^n}{n!}
=\sum_{k=0}^N\frac{(-1)^k\theta^{2k}}{(2k)!}
+i\sum_{k=0}^N\frac{(-1)^k\theta^{2k+1}}{(2k+1)!}.$$
由 `prop.exp-convergence`，左边趋于 $\exp(i\theta)$。由 `prop.trig-series-radius` 和 `def.trig-function`，右边趋于 $\cos\theta+i\sin\theta$。这里先分拆有限和，所以不需要另用无穷级数的重排定理。

> 整条证明只有「拆奇数项与偶数项」这一个动作 —— 但这一步把指数函数与三角函数之间的关系揭示成**一个恒等式**，而不是两个巧合。
