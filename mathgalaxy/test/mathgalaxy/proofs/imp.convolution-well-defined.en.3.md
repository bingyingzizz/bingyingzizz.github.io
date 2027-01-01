# imp.convolution-well-defined · implication · reviewed translation

**(2)** Handle the real and imaginary parts separately as in `def.integral-complex`. Fix $x,N$ and put $F(t)=f(t)g(x-t)$. It is continuous and therefore Riemann integrable on every finite closed interval; on such intervals the Riemann integral agrees with the Lebesgue integral by `prop.riemann-implies-lebesgue`. Use the substitution $\varphi(s)=x-s$ on $[x-N,x+N]$, with $\varphi(x-N)=N$, $\varphi(x+N)=-N$, $\varphi'=-1$, and $F(\varphi(s))=f(x-s)g(s)$. By `prop.integration-substitution` we obtain $-\int_{x-N}^{x+N}f(x-s)g(s)ds=\int_N^{-N}F(t)dt=-\int_{-N}^NF(t)dt$, or equivalently $\int_{-N}^Nf(t)g(x-t)dt=\int_{x-N}^{x+N}f(x-s)g(s)ds$. Now let $N\to\infty$. The left integrand 

> continued in proofs/imp.convolution-well-defined.en.4.md
