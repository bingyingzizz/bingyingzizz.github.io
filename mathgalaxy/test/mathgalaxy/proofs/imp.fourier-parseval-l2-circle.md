# 由完备标准正交族应用一般 Parseval 等式
`imp.fourier-parseval-l2-circle` · 推出 · strong 边 · 根 `../`

`prop.fourier-partial-sum-best-approximation` Fourier 部分和的最佳平方逼近 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性 + `thm.bessel-parseval` Bessel 与 Parseval → `thm.fourier-parseval-l2-circle` 圆周 L² 的 Fourier 均方收敛与 Parseval 等式

由 `prop.fourier-partial-sum-best-approximation` 中已验证的内积与取商，$L^2(\mathbb T)$ 是内积空间，系数是给定的内积且不依赖代表元。由 `prop.circle-exponential-orthogonality` 取周期 $L=2\pi$，知 $(e_k)_{k\in\mathbb Z}$ 是标准正交族。由 `prop.trigonometric-polynomial-l2-circle-density`，它的有限线性张成在 $L^2(\mathbb T)$ 中稠密，所以是完备标准正交族。

> 续见 proofs/imp.fourier-parseval-l2-circle.2.md
