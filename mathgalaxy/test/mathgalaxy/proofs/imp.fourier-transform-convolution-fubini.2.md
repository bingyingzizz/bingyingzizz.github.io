# 由绝对可积性换序，再用平移公式
`imp.fourier-transform-convolution-fubini` · 推出 · strong 边 · 根 `../`

`prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `lem.integral-affine-real-line` 全实轴上的仿射换元 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `cor.borel-product` 可数积的 Borel 代数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `thm.fourier-transform-convolution` 卷积的 Fourier 变换是变换之积

测空间的积 $\sigma$ 代数。实直线上的 Lebesgue 测度是 $\sigma$ 有限的。由 `prop.complex-exp-polar`，指数因子的模为 $1$。用 `thm.tonelli` 得
$$\iint |H(x,t)|\,dx\,dt=\int |f(t)|\left(\int |g(x-t)|\,dx\right)dt=\|f\|_1\|g\|_1<\infty.$$
其中换元由 `lem.integral-affine-real-line` 对 $g$ 取 

> 续见 proofs/imp.fourier-transform-convolution-fubini.3.md
