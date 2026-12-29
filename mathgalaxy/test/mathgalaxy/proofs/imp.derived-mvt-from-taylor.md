# Taylor 公式取 $n=0$ 就是 Lagrange 中值定理
`imp.derived-mvt-from-taylor` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 → `thm.mvt` Lagrange 中值定理

在 `thm.taylor` 中取 $n = 0$、$x_0 = a$、$x = b$。此时「$0$ 阶连续导数」就是 $f$ 在 $[a,b]$ 上连续，「在 $(a,b)$ 内 $1$ 阶可导」就是在 $(a,b)$ 内可导，正是中值定理的假设。

求和只剩 $k = 0$ 的一项 $f(a)$，余项的分母是 $(0+1)! = 1$，中间点严格介于两端之间，于是

$$f(b) = f(a) + f^{\prime}(\xi)\,(b-a), \qquad \xi \in (a,b),$$

即 $f(b)-f(a) = f^{\prime}(\xi)\,(b-a)$。∎

> $n=0$ 时，Taylor 公式的假设与结论恰好化为中值定理。Taylor 公式的主证明逐次使用 Rolle 定理，没有用到中值定理，所以这条补充推导不构成循环。
