# imp.plancherel-schwartz · implication · reviewed translation

By `cor.fourier-transform-automorphism-schwartz`, $\hat f\in\mathcal S$ and $\mathcal F^*\hat f=f$. Choose $g=\overline{\hat f}$. Complex conjugation commutes with differentiation in the real variable and preserves moduli, so `prop.schwartz-pointwise-algebra` implies $g\in\mathcal S$. The definition `def.integral-complex` permits moving the conjugation inside an absolutely convergent integral. Then `def.fourier-transform-schwartz` gives
$$\hat g(x)=\overline{\int_{\mathbb R}\hat f(\xi)e^{2\pi ix\xi}\,d\xi}=\overline{f(x)}.$$
Applying `prop.fourier-multiplication-formula` to $f,g$ yields
$$\int |f|^2=\int f\hat g=\int\hat f g=\int|\hat f|^2.$$
Both sides converge absolutely. ∎

[Chinese original](./imp.plancherel-schwartz.md)
