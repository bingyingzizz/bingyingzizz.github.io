# 由调制与乘法公式得到卷积的反演表达，再用 Fourier 自同构
`imp.fourier-transform-convolution` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `def.convolution` Schwartz 函数的卷积 + `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构 + `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式） + `prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 → `thm.fourier-transform-convolution` 卷积的 Fourier 变换是变换之积

由 `cor.fourier-transform-automorphism-schwartz`，$\hat f,\hat g\in\mathcal S$ 且 $\mathcal F^*$ 是 $\mathcal F$ 的逆。令 $u=\hat f\hat g$。由 `prop.schwartz-pointwise-algebra`，$u\in\mathcal S$。

> 续见 proofs/imp.fourier-transform-convolution.2.md
