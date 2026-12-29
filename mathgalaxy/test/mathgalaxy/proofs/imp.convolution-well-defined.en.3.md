# imp.convolution-well-defined · implication · draft translation

**(2)** Treat real and imaginary parts separately (`def.integral-complex`). Fix $x,N$ and set $F(t)=f(t)g(x-t)$ (continuous and therefore Riemann integrable on every finite closed interval; the Riemann integral on such an interval equals the Lebesgue integral, `prop.riemann-implies-lebesgue`). Take $\varphi(s)=x-s$ on $[x-N,x+N]$, $\varphi(x-N)=N$, $\varphi(x+N)=-N$, $\varphi'=-1$, $F(\varphi(s))=f(x-s)g(s)$. `prop.integration-substitution` gives $-\int_{x-N}^{x+N}f(x-s)g(s)ds=\int_N^{-N}F(t)dt=-\int_{-N}^NF(t)dt$, i.e. $\int_{-N}^Nf(t)g(x-t)dt=\int_{x-N}^{x+N}f(x-s)g(s)ds$. Let $N\to\infty$: the left integrand $F\mathbf 1_{[-N,N]}$ is dominated by $\|g\|_\infty|f|\in L^1$, so by 

> continued in proofs/imp.convolution-well-defined.en.4.md
