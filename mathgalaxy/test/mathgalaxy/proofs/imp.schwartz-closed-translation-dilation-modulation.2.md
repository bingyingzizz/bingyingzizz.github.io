# 用链式法则与乘积法则估计加权导数
`imp.schwartz-closed-translation-dilation-modulation` · 推出 · strong 边 · 根 `../`

`thm.derivative-rules` 求导法则 + `thm.binomial` 二项式定理 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭

**(2) 伸缩。** $g(x)=f(\delta x)$ 光滑，$g^{(n)}(x)=\delta^nf^{(n)}(\delta x)$（链式法则归纳）。于是 $|x|^k|g^{(n)}(x)|=\delta^{n-k}\,|\delta x|^k|f^{(n)}(\delta x)|\le\delta^{n-k}p_{n,k}(f)<\infty$。

> 续见 proofs/imp.schwartz-closed-translation-dilation-modulation.3.md
