# imp.gaussian-fixed-by-fourier · implication · draft translation

Set $f(x)=e^{-\pi x^2}$. By `prop.gaussian-schwartz`, $f\in\mathcal S$. By `prop.exp-properties` and `thm.derivative-rules`, $f^\prime(x)=-2\pi xf(x)$. Apply the coordinate-multiplication and differentiation formulas of `prop.fourier-transform-rules` successively to $f$, extracting constants using the integral definition in `def.fourier-transform-schwartz`, to obtain
$$\frac{d}{d\xi}\hat f(\xi)=\widehat{-2\pi ixf}(\xi)=i\widehat{f^\prime}(\xi)=i(2\pi i\xi)\hat f(\xi)=-2\pi\xi\hat f(\xi).$$
$u(\xi)=\hat f(\xi)e^{\pi\xi^2}$ is differentiable. We have $u'=(\hat f'+2\pi\xi\hat f)e^{\pi\xi^2}=0$ (product rule on real and imaginary parts). By `cor.constant-iff-zero-derivative`,

> continued in proofs/imp.gaussian-fixed-by-fourier.en.3.md
