# 用链式法则与乘积法则估计加权导数
`imp.schwartz-closed-translation-dilation-modulation` · 推出 · strong 边 · 根 `../`

`thm.derivative-rules` 求导法则 + `thm.binomial` 二项式定理 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭

**(3) 调制。** 令 $m(x)=e^{-2\pi ihx}$。由 `prop.exp-properties`（$\exp'=\exp$，链式法则沿实参数）$m'=-2\pi ih\,m$；对实数 $\theta$ 有 $\overline{\exp(i\theta)}=\exp(-i\theta)$（对 `def.exp-function` 中的幂级数逐项取共轭），故 $|m|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$，即 $|m|=1$。由乘积法则归纳，
$$(mf)^{(n)}=\sum_{j=0}^n\binom nj(-2\pi ih)^{n-j}\,m\,f^{(j)},$$
于是 $|x|^k|(mf)^{(n)}(x)|\le\sum_{j=0}^n\binom nj(2\pi|h|)^{n-j}p_{j,k}(f)<\infty$。∎
