# imp.fourier-transform-rules · implication · reviewed translation

**(5) Multiplication by the coordinate.** Put $h(x,\xi)=f(x)e^{-2\pi ix\xi}$. The derivative $\partial_\xi h=-2\pi ixf(x)e^{-2\pi ix\xi}$ exists everywhere by `prop.exp-properties`, differentiating along a real parameter. Moreover, $|\partial_\xi h|\le2\pi|x||f(x)|=:G(x)$, with $G\in L^1$ independently of $\xi$, because $xf\in\mathcal S$ and its Fourier integral at frequency zero converges absolutely. For every $\xi$, the function $h(\cdot,\xi)$ is absolutely integrable. For any positive integer $N$, part (b) of `thm.differentiate-under-integral` applied on $[-N,N]$ proves $\hat f$ differentiable on $(-N,N)$. As $N$ is arbitrary, $\hat f$ is differentiable everywhere and 

> continued in proofs/imp.fourier-transform-rules.en.4.md
