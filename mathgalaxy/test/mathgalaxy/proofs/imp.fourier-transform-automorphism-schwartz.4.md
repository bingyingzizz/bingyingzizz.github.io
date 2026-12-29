# 由反演公式与反射算子给出双侧逆
`imp.fourier-transform-automorphism-schwartz` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `def.integral-complex` 复函数的积分 + `thm.fourier-inversion` Fourier 反演公式 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 → `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构

**(2)(3)。** 反演公式对 $f\in\mathcal S$ 说：$f(x)=\int\hat f(\xi)e^{2\pi ix\xi}d\xi=(\mathcal F^*\mathcal Ff)(x)$，即 $\mathcal F^*\mathcal F=\mathrm{Id}$，也就是 $R\mathcal F\mathcal F=\mathrm{Id}$。两边左乘 $R$：$\mathcal F^2=R$，于是 $\mathcal F^4=R^2=\mathrm{Id}$。此外 $\mathcal F R=\mathcal F\mathcal F^2=\mathcal F^3=\mathcal F^2\mathcal F=R\mathcal F$，所以


> 续见 proofs/imp.fourier-transform-automorphism-schwartz.5.md
