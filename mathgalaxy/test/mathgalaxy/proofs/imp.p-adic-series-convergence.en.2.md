# imp.p-adic-series-convergence · implication · draft translation

If the partial sum sequence $s_N$ converges to $s$ in this metric, the strong triangle inequality gives $|x_n|_p=|s_n-s_{n-1}|_p\le\max(|s_n-s|_p,|s_{n-1}-s|_p)\to0$ ($n\ge2$). Conversely, repeatedly applying the non-Archimedean inequality on the completion gives for $m>n$
$$\Bigl|\sum_{k=n+1}^{m}x_k\Bigr|_p\le\max_{n<k\le m}|x_k|_p.$$
Given $\varepsilon>0$, convergence of the terms to zero ensures that all sufficiently late terms have absolute value less than $\varepsilon$; hence the right-hand side is less than $\varepsilon$. The partial sums form a Cauchy sequence, which converges by completeness of $\mathbb Q_p$.

[Chinese original](./imp.p-adic-series-convergence.md)
