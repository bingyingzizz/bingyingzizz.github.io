# imp.nt-newman · implication · draft translation

**Deduce the limit from convergence of the integral.** Write $h(t)=\psi(e^{t})e^{-t}$, so $f=h-1$. Fix $\varepsilon>0$. Since $\int_{0}^{\infty}f$ converges, $\int_{T}^{T+\varepsilon}f\to0$, or equivalently $\frac1\varepsilon\int_{T}^{T+\varepsilon}h\to1$ as $T\to\infty$. Since $\psi$ is nondecreasing, for $T\le t\le T+\varepsilon$ we have $e^{-\varepsilon}h(T)\le h(t)\le e^{\varepsilon}h(T+\varepsilon)$, and therefore
$$e^{-\varepsilon}h(T)\le\frac1\varepsilon\int_{T}^{T+\varepsilon}h\le e^{\varepsilon}h(T+\varepsilon).$$
Let $T\to\infty$ to obtain $\limsup h\le e^{\varepsilon}$ and $\liminf h\ge e^{-\varepsilon}$. Then let $\varepsilon\to0$ to get $h\to1$, that is, $\psi(x)\sim x$.

> continued in proofs/imp.nt-newman.en.7.md
