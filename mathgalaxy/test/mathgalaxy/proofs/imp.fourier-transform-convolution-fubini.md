# 由绝对可积性换序，再用平移公式
`imp.fourier-transform-convolution-fubini` · 推出 · strong 边 · 根 `../`

`prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `lem.integral-affine-real-line` 全实轴上的仿射换元 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `cor.borel-product` 可数积的 Borel 代数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `thm.fourier-transform-convolution` 卷积的 Fourier 变换是变换之积

由 `prop.convolution-schwartz-closed`，卷积属于 Schwartz 空间，其 Fourier 变换在每个频率上都有定义。固定频率 $\xi$，考虑连续函数 $H(x,t)=f(t)g(x-t)e^{-2\pi ix\xi}$。由 `cor.continuous-measurable`，$H$ 是 Borel 可测的。由 `cor.borel-product`（其余因子取单点空间），平面 Borel 集属于两个 Lebesgue 可

> 续见 proofs/imp.fourier-transform-convolution-fubini.2.md
