# imp.fourier-series-differentiable-point · implication · draft translation

Put $h(t)=(f(t_0-t)-f(t_0))/\sin(t/2)$ ($t\ne0$), and put $h(0)=-2f'(t_0)$. Differentiability makes $h$ bounded near $0$ and continuous at $0$. On any closed subinterval avoiding zero it is integrable by `prop.riemann-product`. The subintervals on either side of the origin with total length $2\delta$ contribute at most $4\delta\sup|h|$ to the gap between upper and lower sums, which can be arbitrarily small. Apply `thm.darboux-criterion` separately to the real and imaginary parts, so $h$ is Riemann integrable on $[-\pi,\pi]$.

> continued in proofs/imp.fourier-series-differentiable-point.en.3.md
