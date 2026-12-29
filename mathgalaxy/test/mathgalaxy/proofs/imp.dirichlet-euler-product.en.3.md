# imp.dirichlet-euler-product · implication · draft translation

Fix a positive integer $N$ and choose $K$ so that $2^K\ge N$. By the fundamental theorem of arithmetic and the complete multiplicativity of $\chi$,
$$\prod_{p\le N}\sum_{k=0}^{K}z_p^k=\sum_{m\in S_{N,K}}\chi(m)m^{-s},$$
where $S_{N,K}$ consists of the positive integers all of whose prime factors are at most $N$ and all of whose prime exponents are at most $K$. If $m\notin S_{N,K}$, then either $m$ has a prime factor larger than $N$, or some prime exponent exceeds $K$, in which case $m>2^K$. In either case $m>N$. Hence the expression above differs from $L(s,\chi)$ by at most $\sum_{m>N}m^{-\sigma}$ in modulus. Let first $K\to\infty$, then $N\to\infty$, to obtain the product formula.

> continued in proofs/imp.dirichlet-euler-product.en.4.md
