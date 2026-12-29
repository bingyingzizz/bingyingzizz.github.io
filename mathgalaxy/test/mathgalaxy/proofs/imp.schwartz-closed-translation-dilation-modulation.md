# 用链式法则与乘积法则估计加权导数
`imp.schwartz-closed-translation-dilation-modulation` · 推出 · strong 边 · 根 `../`

`thm.derivative-rules` 求导法则 + `thm.binomial` 二项式定理 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭

设 $f\in\mathcal S(\mathbb R)$，记 $p_{n,k}(f)=\sup_x|x|^k|f^{(n)}(x)|<\infty$。导数按实部、虚部分别用 `thm.derivative-rules`。

**(1) 平移。** $g(x)=f(x+h)$ 光滑，$g^{(n)}(x)=f^{(n)}(x+h)$（链式法则）。由 $|x|\le|x+h|+|h|$ 与 `thm.binomial`，
$$|x|^k|g^{(n)}(x)|\le\sum_{j=0}^k\binom kj|h|^{k-j}\,|x+h|^j\,|f^{(n)}(x+h)|\le\sum_{j=0}^k\binom kj|h|^{k-j}p_{n,j}(f)<\infty .$$

> 续见 proofs/imp.schwartz-closed-translation-dilation-modulation.2.md
