# imp.weierstrass-polynomial-approximation-2 · implication (derived) · draft translation

Expanding $q(x-t)$ by the binomial theorem and integrating termwise shows that $P(x)=\int_{-M}^M g(t)q(x-t)\,\mathrm{d}t$ is a real-coefficient polynomial. By the absolute-value inequality for integrals, $|P(x)-F_d(x)|$ is at most the right-hand side above multiplied by $\int_{-M}^M|g(t)|\,\mathrm{d}t$, so $|P(x)-f(x)|<\varepsilon$ on $[a,b]$. Taking successive $\varepsilon=1/n$ yields the desired sequence. In the complex-valued case, use real-coefficient polynomials $P_n,Q_n$ to approximate the real and imaginary parts uniformly; the triangle inequality gives that $P_n+iQ_n$ uniformly approximates $f$. ∎

> continued in proofs/imp.weierstrass-polynomial-approximation-2.en.7.md
