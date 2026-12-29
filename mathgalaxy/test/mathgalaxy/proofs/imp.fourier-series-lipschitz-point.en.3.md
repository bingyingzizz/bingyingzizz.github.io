# imp.fourier-series-lipschitz-point · implication · draft translation

$h$ is bounded and for each $\varepsilon>0$ is Riemann integrable on $\varepsilon\le|t|\le\pi$, hence Riemann integrable on $[-\pi,\pi]$: a small interval around zero contributes at most twice the absolute bound times length to the gap between upper and lower sums, while outside it a partition makes the gap arbitrarily small (treat real and imaginary parts separately in the complex case). The desired difference equals $\frac1{2\pi}\int h(t)\sin((N+\frac12)t)\,dt$. Apply the sine form of `thm.riemann-lebesgue` at frequency $N+1/2$ to see it tends to zero. $\blacksquare$

[Chinese original](./imp.fourier-series-lipschitz-point.md)
