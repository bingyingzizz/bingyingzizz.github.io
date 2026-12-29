# imp.fourier-inversion · implication · draft translation

By `thm.fourier-transform-schwartz-to-schwartz` and `lem.schwartz-integrable-bounded`, $\hat f\in L^1$. For $t\ge0$ the exponential series gives $e^t\ge1$, and by `prop.exp-properties` obtain $0<e^{-t}=1/e^t\le1$. Also by `prop.complex-exp-polar`, $|e^{2\pi ix\xi}|=1$. Therefore
$$|\hat f(\xi)e^{-\pi\delta\xi^2}e^{2\pi ix\xi}|\le|\hat f(\xi)|.$$
This domination also ensures absolute convergence of the inversion integral. Take any positive sequence $\delta_j\to0$; by continuity of the exponential function, $e^{-\pi\delta_j\xi^2}\to1$. By `thm.dct` the right side tends to $\int\hat f(\xi)e^{2\pi ix\xi}\,d\xi$, which equals the limit of the left side.

[Chinese original](./imp.fourier-inversion.md)
