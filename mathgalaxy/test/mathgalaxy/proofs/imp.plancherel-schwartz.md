# 用 Fourier 乘法公式、反演与复共轭比较模平方积分
`imp.plancherel-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构 + `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式） + `def.integral-complex` 复函数的积分 → `thm.plancherel-schwartz` Schwartz 空间上的 Plancherel 公式

由 `cor.fourier-transform-automorphism-schwartz`，$\hat f\in\mathcal S$ 且 $\mathcal F^*\hat f=f$。取 $g=\overline{\hat f}$。共轭与实变量求导交换并保持模长，故由 `prop.schwartz-pointwise-algebra` 有 $g\in\mathcal S$。由 `def.integral-complex` 可将共轭移入绝对收敛的积分，按 `def.fourier-transform-schwartz` 得
$$\hat g(x)=\overline{\int_{\mathbb R}\hat f(\xi)e^{2\pi ix\xi}\,d\xi}=\overline{f(x)}.$$
对 $f,g$ 用 `prop.fourier-multiplication-formula`，即得


> 续见 proofs/imp.plancherel-schwartz.2.md
