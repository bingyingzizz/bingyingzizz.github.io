# imp.fourier-transform-rules · implication · draft translation

**(5) Multiplication by the coordinate.** Set $h(x,\xi)=f(x)e^{-2\pi ix\xi}$. $\partial_\xi h=-2\pi ixf(x)e^{-2\pi ix\xi}$ exists everywhere (differentiate along the real parameter by `prop.exp-properties`), and $|\partial_\xi h|\le2\pi|x||f(x)|=:G(x)$, where $G\in L^1$ is independent of $\xi$ ($xf\in\mathcal S$, using absolute convergence of its transform at zero frequency). For each $\xi$, $h(\cdot,\xi)$ is absolutely integrable. For each positive integer $N$, `thm.differentiate-under-integral`(b) on $[-N,N]$ implies $\hat f$ is differentiable on $(-N,N)$. Since $N$ is arbitrary, $\hat f$ is differentiable everywhere and 

> continued in proofs/imp.fourier-transform-rules.en.4.md
