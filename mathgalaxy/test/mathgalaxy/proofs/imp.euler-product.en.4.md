# imp.euler-product · implication (derived) · draft translation

We next show that the limit is nonzero. Expanding the finite product and using unique prime factorization gives
$$\prod_{p\le N}|1-p^{-s}|\le\prod_{p\le N}(1+p^{-\sigma})\le\sum_{n\ge1}n^{-\sigma}=\zeta(\sigma).$$
Thus every partial Euler product $\prod_{p\le N}(1-p^{-s})^{-1}$ has modulus at least $1/\zeta(\sigma)$, as does the limit.

Finally, $|1-p^{-s}|\ge1-2^{-\sigma}$, so
$$\sum_p\left|\frac{1}{1-p^{-s}}-1\right|=\sum_p\frac{p^{-\sigma}}{|1-p^{-s}|}\le\frac{1}{1-2^{-\sigma}}\sum_{n\ge2}n^{-\sigma}<\infty,$$
which proves absolute convergence of the product.

[Chinese original](./imp.euler-product.md)
