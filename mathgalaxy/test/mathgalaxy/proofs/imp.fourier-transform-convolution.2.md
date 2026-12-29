# 由调制与乘法公式得到卷积的反演表达，再用 Fourier 自同构
`imp.fourier-transform-convolution` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `def.convolution` Schwartz 函数的卷积 + `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构 + `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式） + `prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 → `thm.fourier-transform-convolution` 卷积的 Fourier 变换是变换之积

固定 $x$，由 `prop.schwartz-closed-translation-dilation-modulation`，$h_x(\xi)=e^{2\pi ix\xi}\hat g(\xi)$ 属于 $\mathcal S$。由 `def.fourier-transform-schwartz`，
$$\widehat{h_x}(t)=(\mathcal F^*\hat g)(x-t)=g(x-t).$$
因此按 `def.convolution` 和 `prop.fourier-multiplication-formula`，


> 续见 proofs/imp.fourier-transform-convolution.3.md
