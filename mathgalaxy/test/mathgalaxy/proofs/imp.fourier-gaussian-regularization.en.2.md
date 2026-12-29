# imp.fourier-gaussian-regularization · implication · draft translation

Set $G_\delta(\xi)=e^{-\pi\delta\xi^2}$. By `cor.gaussian-kernel-fourier`,
$$K_{1/\delta}=\sqrt\delta\,G_\delta\in\mathcal S,\qquad\widehat{K_{1/\delta}}(y)=e^{-\pi y^2/\delta}=\sqrt\delta\,K_\delta(y).$$
Fix $x$; by `prop.fourier-affine-modulation`, $F(y)=f(x+y)$ belongs to Schwartz space. For $F,K_{1/\delta}$, apply `prop.fourier-multiplication-formula` and cancel $\sqrt\delta$, yielding the absolutely convergent equality
$$\int F(y)K_\delta(y)\,dy=\int\widehat F(\xi)G_\delta(\xi)\,d\xi.$$
On the left use `lem.integral-affine-real-line` with $t=x+y$ and evenness of the kernel to obtain $\int f(t)K_\delta(x-t)\,dt$. On the right take $a=1,b=x,c=0$ and

> continued in proofs/imp.fourier-gaussian-regularization.en.3.md
