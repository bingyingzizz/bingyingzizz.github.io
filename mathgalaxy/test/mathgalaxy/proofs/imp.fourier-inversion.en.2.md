# imp.fourier-inversion · implication · draft translation

Using `thm.fourier-transform-schwartz-to-schwartz` and `lem.schwartz-integrable-bounded`, we have $\hat f\in L^1$. For $t\ge0$ the exponential series shows $e^t\ge1$, and `prop.exp-properties` gives $0<e^{-t}=1/e^t\le1$. Moreover, by `prop.complex-exp-polar`, $|e^{2\pi ix\xi}|=1$. Hence
$$|\hat f(\xi)e^{-\pi\delta\xi^2}e^{2\pi ix\xi}|\le|\hat f(\xi)|.$$
This domination also establishes absolute convergence of the inversion integral. For any sequence of positive numbers $\delta_j\to0$, continuity of the exponential implies $e^{-\pi\delta_j\xi^2}\to1$. By `thm.dct` the right-hand side tends to $\int\hat f(\xi)e^{2\pi ix\xi}\,d\xi$, the same as the limit on the left.

[Chinese original](./imp.fourier-inversion.md)
