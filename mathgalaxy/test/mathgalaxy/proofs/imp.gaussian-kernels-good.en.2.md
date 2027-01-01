# imp.gaussian-kernels-good · implication · reviewed translation

By the series and addition formula in `def.exp-function` we have $e^s\ge 1+s$ for $s\ge0$ and $e^{-s}=1/e^s>0$, so $K_\delta>0$. By `cor.gaussian-kernel-fourier` at frequency zero and `def.fourier-transform-schwartz`,
$$\int_{\mathbb R}K_\delta(x)\,dx=\widehat{K_\delta}(0)=1.$$
Fix $\eta>0$. Compare the two scales on $|x|\ge\eta$ to get
$$\frac{K_\delta(x)}{K_{2\delta}(x)}=\sqrt 2\,e^{-\pi x^2/(2\delta)}\le\frac{\sqrt 2}{1+\pi\eta^2/(2\delta)}.$$
The right side tends to zero and the integral of $K_{2\delta}$ is also $1$, so the desired tail integral tends to zero. ∎

[Chinese original](./imp.gaussian-kernels-good.md)
