# imp.euler-product · implication (derived) · draft translation

Fix a positive integer $N$ and choose $K$ so that $2^K\ge N$. Multiply the finite sums over all $p\le N$ and expand. By the fundamental theorem of arithmetic, the exponent tuples give exactly the positive integers all of whose prime factors are at most $N$ and all of whose prime exponents are at most $K$. Each occurs once, and taking all exponents zero gives $1$. Denote this set of integers by $S_{N,K}$. If $n\notin S_{N,K}$, then either $n$ has a prime factor exceeding $N$ or some prime exponent exceeds $K$, in which case $n>2^K$. In either case $n>N$, so
$$\left|\zeta(s)-\prod_{p\le N}\sum_{k=0}^{K}p^{-ks}\right|\le\sum_{n>N}n^{-\sigma}.$$
Let first $K\to\infty$ and then $N\to\infty$. The tail sum on the 

> continued in proofs/imp.euler-product.en.3.md
