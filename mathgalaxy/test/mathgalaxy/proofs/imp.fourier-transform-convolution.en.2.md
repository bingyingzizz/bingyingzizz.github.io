# imp.fourier-transform-convolution · implication (derived) · draft translation

Fix $x$; by `prop.schwartz-closed-translation-dilation-modulation`, $h_x(\xi)=e^{2\pi ix\xi}\hat g(\xi)$ belongs to $\mathcal S$. By `def.fourier-transform-schwartz`,
$$\widehat{h_x}(t)=(\mathcal F^*\hat g)(x-t)=g(x-t).$$
Hence according to `def.convolution` and `prop.fourier-multiplication-formula`,
$$(f*g)(x)=\int f(t)\widehat{h_x}(t)\,dt=\int\hat f(\xi)h_x(\xi)\,d\xi=(\mathcal F^*u)(x).$$
The multiplication formula already ensures absolute convergence on both sides. Consequently $f*g\in\mathcal S$, and applying $\mathcal F$ yields $\widehat{f*g}=u$. ∎

[Chinese original](./imp.fourier-transform-convolution.md)
