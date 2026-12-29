# imp.poisson-summation-schwartz · implication · draft translation

The moduli of the terms on the right are $|\hat f(n)|$. By `prop.weierstrass-m-test` and `thm.uniform-limit-continuous` the right side and the series of absolute values both converge uniformly on the real line. The right side defines a continuous $1$-periodic function $H$. Multiplication by $e^{-2\pi imx}$ preserves uniform convergence. Apply `thm.uniform-limit-integral` to real and imaginary parts separately, and then use `prop.circle-exponential-orthogonality` with $L=1$, obtaining
$$\int_0^1 H(x)e^{-2\pi imx}\,dx=\lim_{N\to\infty}\sum_{|n|\le N}\hat f(n)\delta_{nm}=\hat f(m).$$
Set $D(t)=(F-H)(t/(2\pi))$. In the normalized integral, uniform partitions of $t=2\pi x$ correspond to unifor

> continued in proofs/imp.poisson-summation-schwartz.en.3.md
