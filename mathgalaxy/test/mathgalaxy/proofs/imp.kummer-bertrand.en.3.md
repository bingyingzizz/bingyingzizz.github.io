# imp.kummer-bertrand · implication · reviewed translation

 (`thm.integral-test`, $\int_2^{N}\frac{dx}{x\log x}=\log\log N-\log\log 2\to\infty$), so divergence follows from the divergence case.
$\beta=1$: $K_n\to0$. The examples $\sum1/(n\log n)$ and $\sum1/(n\log n(\log\log n)^2)$ both begin at $n=3$. The successive-term ratio of the former is $(n+1)\log(n+1)/(n\log n)$, and the above formula gives $\beta=1$. The latter ratio has the additional factor $(\log\log(n+1)/\log\log n)^2=1+O(1/(n\log n\log\log n))$ (by the mean value theorem), which does not change this coefficient. The latter integrand is positive and decreasing and has antiderivative $-1/\log\log x$. Thus by the integral test the latter series converges while the former diverges; there is no conc

> continued in proofs/imp.kummer-bertrand.en.4.md
