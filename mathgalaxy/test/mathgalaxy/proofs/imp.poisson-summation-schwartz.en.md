# imp.poisson-summation-schwartz · implication · draft translation

prop.schwartz-periodization + thm.fourier-transform-schwartz-to-schwartz + prop.weierstrass-m-test + thm.uniform-limit-continuous + thm.uniform-limit-integral + prop.circle-exponential-orthogonality + cor.fourier-parseval-riemann ⇒ thm.poisson-summation-schwartz

Compute Fourier coefficients after periodization and use Parseval's identity to determine the continuous function

By `prop.schwartz-periodization` the left side is a continuous $1$-periodic function $F$, whose $m$th Fourier coefficient is $\hat f(m)$. By `thm.fourier-transform-schwartz-to-schwartz`, $\hat f\in\mathcal S$. Apply the same periodization proposition to $\hat f$, evaluating at $x=0$ to obtain $\sum_n|\hat f(n)|<\infty$.

> continued in proofs/imp.poisson-summation-schwartz.en.2.md
