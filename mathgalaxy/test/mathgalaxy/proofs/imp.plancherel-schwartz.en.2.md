# imp.plancherel-schwartz · implication · draft translation

By `cor.fourier-transform-automorphism-schwartz`, $\hat f\in\mathcal S$ and $\mathcal F^*\hat f=f$. Take $g=\overline{\hat f}$. Conjugation commutes with differentiation in a real variable and preserves modulus, so by `prop.schwartz-pointwise-algebra` we have $g\in\mathcal S$. By `def.integral-complex` conjugation can be brought inside the absolutely convergent integral; using `def.fourier-transform-schwartz` gives
$$\hat g(x)=\overline{\int_{\mathbb R}\hat f(\xi)e^{2\pi ix\xi}\,d\xi}=\overline{f(x)}.$$
Apply `prop.fourier-multiplication-formula` to $f,g$ to obtain
$$\int |f|^2=\int f\hat g=\int\hat f g=\int|\hat f|^2.$$
Both sides converge absolutely. ∎

[Chinese original](./imp.plancherel-schwartz.md)
