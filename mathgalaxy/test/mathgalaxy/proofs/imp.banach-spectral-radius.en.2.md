# imp.banach-spectral-radius · implication · draft translation

**Lower bound.** If $\lambda\in\sigma_{\mathcal A}(a)$, then for every $n\ge1$,
$$\lambda^n1-a^n=(\lambda1-a)\sum_{k=0}^{n-1}\lambda^{n-1-k}a^k.$$
The two factors on the right commute. If their product were invertible, its inverse would commute with both factors, since commuting with an invertible element is equivalent to commuting with its inverse. The second factor times the inverse of the product would then be a two-sided inverse of the first factor, a contradiction. Hence $\lambda^n\in\sigma_{\mathcal A}(a^n)$. The norm bound for the spectrum gives $|\lambda|^n\le\|a^n\|$, so $\rho\le\|a^n\|^{1/n}$ for every $n\ge1$.

> continued in proofs/imp.banach-spectral-radius.en.3.md
